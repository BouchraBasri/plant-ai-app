"use client";

import { useSearchParams } from "next/navigation";
import Voice from "../../components/voice";
import { diseaseInfo } from "../../utils/diseaseInfo";

export default function ResultClient() {
  const params = useSearchParams();

  const diseaseRaw = params.get("disease") || "غير معروف";
  const confidence = Number(params.get("confidence") || 0);

  const disease = diseaseRaw.replace(/___/g, " ");

  const explanation =
    diseaseInfo[diseaseRaw] ||
    "ما قدرناش نفسرو هاد المرض دابا ولكن النبتة باينة مريضة";

  const isHealthy = disease.toLowerCase().includes("healthy");

  const message = isHealthy
    ? `النبتة باينة مزيانة وما فيها حتى مشكل`
    : confidence > 0.9
    ? `النبتة فيها ${disease} والحالة خطيرة خاصك تدخل بسرعة`
    : `النبتة فيها ${disease} ولكن الحالة ماشي خطيرة بزاف`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-200 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 text-center">

        <div className={`text-2xl font-bold ${isHealthy ? "text-green-600" : "text-red-500"}`}>
          {isHealthy ? "🟢 النبتة مزيانة" : "🔴 النبتة مريضة"}
        </div>

        <div className="mt-4 text-xl font-semibold">
          {disease}
        </div>

        <div className="mt-2 text-gray-500">
          نسبة الثقة: {(confidence * 100).toFixed(1)}%
        </div>

        <div className="mt-4 bg-green-50 p-4 rounded-xl text-right">
          <p className="text-sm text-gray-700">🧠 الشرح:</p>
          <p className="mt-1 font-medium">{explanation}</p>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div
            className={`h-2 rounded-full ${isHealthy ? "bg-green-500" : "bg-red-500"}`}
            style={{ width: `${confidence * 100}%` }}
          />
        </div>

        <div className="mt-6">
          <Voice text={message} />
        </div>

        <button
          onClick={() => (window.location.href = "/")}
          className="mt-6 text-green-600 font-medium"
        >
          ← رجع وحلل صورة أخرى
        </button>

      </div>
    </div>
  );
}