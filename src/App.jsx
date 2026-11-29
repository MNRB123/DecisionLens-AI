
import { useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db, decisionModel } from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [decision, setDecision] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [inferenceSource, setInferenceSource] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // Firebase Authentication
  const handleAuth = async (isSignup) => {
    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        setMessage("Account created successfully!");
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        setMessage("Login successful!");
      }
    } catch (error) {
      console.error("Authentication Error:", error);
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Firebase AI Logic Hybrid Analysis + Firestore
  const analyzeAndSaveDecision = async () => {
    if (!decision.trim() || !user) {
      setMessage("Please describe your decision first.");
      return;
    }

    setLoading(true);
    setMessage("Preparing Firebase Hybrid AI...");
    setAnalysis("");
    setInferenceSource("");

      try {
            setMessage("Connecting to Firebase AI Logic Cloud...");

  const prompt = `
You are DecisionLens AI, an objective decision analysis assistant.

Analyze the following decision carefully:

${decision.trim()}

Provide a practical and balanced analysis in English using these sections:

1. Decision Summary
Explain the decision in simple terms.

2. Potential Benefits
List the main possible benefits.

3. Potential Risks
Identify possible risks and disadvantages.

4. Important Factors
Explain the factors the user should consider.

5. Recommended Next Steps
Give practical actions in a logical order.

6. Final Perspective
Provide a balanced recommendation based only on the information provided.

Important instructions:
- Be objective and practical.
- Do not invent facts or financial figures.
- Clearly mention missing information when relevant.
- Do not guarantee outcomes.
- Keep the response easy to understand.
`;

      setMessage("Firebase AI Logic is generating your analysis...");

      const result = await decisionModel.generateContent(prompt);

      const response = result.response;
      const fullResult = response.text();
      const source = response.inferenceSource || "UNKNOWN";

      if (!fullResult || !fullResult.trim()) {
        throw new Error("AI returned an empty response.");
      }

      setAnalysis(fullResult);
      setInferenceSource(source);

      console.log("Firebase AI inference source:", source);

      setMessage("AI analysis generated. Saving to Firestore...");

      await addDoc(
        collection(db, "users", user.uid, "decisions"),
        {
          description: decision.trim(),
          analysis: fullResult,
          aiModel: "Firebase AI Logic",
          aiMode:
            String(source).toUpperCase() === "ON_DEVICE"
              ? "on-device"
              : "cloud",
          inferenceSource: source,
          createdAt: serverTimestamp(),
        }
      );

      setMessage(
        "Success! Hybrid AI analysis generated and saved to Firestore."
      );
    } catch (error) {
      console.error("DecisionLens Hybrid AI Error:", error);

      setMessage(
        `Error: ${error.message || "Something went wrong."}`
      );
    } finally {
      setLoading(false);
    }
  };

  // Login / Signup Screen
  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <section className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-xl">
          <h1 className="text-3xl font-bold text-center">
            DecisionLens AI
          </h1>

          <p className="text-slate-400 text-center mt-3">
            Make smarter decisions with AI
          </p>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="w-full mt-8 p-3 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="w-full mt-4 p-3 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            disabled={loading}
            onClick={() => handleAuth(false)}
            className="w-full mt-6 p-3 rounded-lg bg-blue-600 font-semibold disabled:opacity-50"
          >
            Login
          </button>

          <button
            disabled={loading}
            onClick={() => handleAuth(true)}
            className="w-full mt-3 p-3 rounded-lg border border-blue-500 text-blue-300 disabled:opacity-50"
          >
            Create Account
          </button>

          {message && (
            <p className="mt-5 text-center text-sm text-amber-300 break-words">
              {message}
            </p>
          )}
        </section>
      </main>
    );
  }

  // Main Decision Workspace
  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <section className="max-w-3xl mx-auto pt-12 pb-12">
        <div className="flex justify-between items-center gap-4">
          <h1 className="text-3xl font-bold">
            DecisionLens AI
          </h1>

          <button
            onClick={() => signOut(auth)}
            className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        <p className="text-slate-400 mt-4">
          Signed in as {user.email}
        </p>

        <div className="mt-10 bg-slate-900 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold">
            Your Decision Workspace
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            Describe your decision and let hybrid AI help you evaluate it.
          </p>

          <textarea
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            placeholder="Describe a decision you want to analyze..."
            disabled={loading}
            className="w-full mt-5 min-h-40 p-4 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
          />

          <button
            onClick={analyzeAndSaveDecision}
            disabled={loading || !decision.trim()}
            className="mt-4 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze & Save Decision"}
          </button>

          {message && (
            <p
              className={`mt-4 text-sm break-words ${
                message.startsWith("Error:")
                  ? "text-red-400"
                  : "text-emerald-400"
              }`}
              role="status"
            >
              {message}
            </p>
          )}
        </div>

        {/* AI Analysis Result */}
        {analysis && (
          <div className="mt-8 bg-slate-900 p-6 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-blue-300">
              AI Decision Analysis
            </h2>

            <div
              className="mt-5 text-slate-200 whitespace-pre-wrap leading-7"
              aria-live="polite"
              aria-busy={loading}
              lang="en"
            >
              {analysis}
            </div>

            <div className="mt-6 border-t border-slate-700 pt-4">
              <p className="text-xs text-slate-400">
                Powered by Firebase AI Logic
              </p>

              <p className="text-sm text-emerald-400 mt-2">
                Inference Source: {inferenceSource}
              </p>
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600 mt-8">
          DecisionLens AI - Your decisions, analyzed responsibly.
        </p>
      </section>
    </main>
  );
}

export default App;
