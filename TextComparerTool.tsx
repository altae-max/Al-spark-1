
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Spinner } from './Spinner';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

interface Diff {
    text: string;
    type: 'common' | 'added' | 'removed';
}

interface ComparisonResult {
    comparison: Diff[];
}

const comparisonSchema = {
    type: Type.OBJECT,
    properties: {
        comparison: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    text: { type: Type.STRING },
                    type: { type: Type.STRING, description: "'common', 'added', or 'removed'" }
                },
                required: ['text', 'type']
            }
        }
    },
    required: ['comparison']
};


export const TextComparerTool: React.FC = () => {
    const [textA, setTextA] = useState('');
    const [textB, setTextB] = useState('');
    const [result, setResult] = useState<ComparisonResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCompare = useCallback(async () => {
        if (!textA.trim() || !textB.trim()) {
            setError('الرجاء إدخال كلا النصين للمقارنة.');
            return;
        }
        setIsLoading(true);
        setError('');
        setResult(null);

        try {
            const prompt = `
                As a text comparison expert, analyze the two texts provided below (Text A and Text B).
                Your goal is to identify the differences between Text A and Text B.
                - 'removed' parts are those present in Text A but not in Text B.
                - 'added' parts are those present in Text B but not in Text A.
                - 'common' parts are identical segments present in both.

                Return a JSON object that represents the comparison, with Text B as the reference. The object should contain an array of objects, where each object has a 'text' and a 'type' ('common', 'added', or 'removed'). The sequence of this array should reconstruct Text B when concatenating 'common' and 'added' parts.

                Text A:
                ---
                ${textA}
                ---

                Text B:
                ---
                ${textB}
                ---
            `;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-pro',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: comparisonSchema,
                },
            });

            const jsonResult = JSON.parse(response.text);
            setResult(jsonResult);

        } catch (err) {
            console.error(err);
            let message = 'حدث خطأ أثناء مقارنة النصوص. يرجى المحاولة مرة أخرى.';
            if (err instanceof Error) {
                const errorMessage = err.message.toLowerCase();
                if (errorMessage.includes('api key not valid')) {
                    message = 'مفتاح API غير صالح. يرجى التأكد من أنه تم إعداده بشكل صحيح.';
                } else if (errorMessage.includes('quota')) {
                    message = 'تم الوصول إلى الحد الأقصى للاستخدام (Quota). يرجى المحاولة مرة أخرى لاحقًا.';
                } else if (errorMessage.includes('fetch') || errorMessage.includes('network')) {
                    message = 'حدث خطأ في الشبكة. يرجى التحقق من اتصالك بالإنترنت.';
                }
            }
            setError(message);
        } finally {
            setIsLoading(false);
        }
    }, [textA, textB]);
    
    const renderResult = () => {
        if (!result) return null;
        return (
             <div className="w-full p-4 bg-gray-100 dark:bg-slate-900/70 rounded-lg border border-gray-200 dark:border-slate-700">
                <h3 className="text-xl font-semibold text-amber-600 dark:text-amber-400 mb-3">نتيجة المقارنة:</h3>
                <p className="whitespace-pre-wrap leading-relaxed text-lg text-gray-800 dark:text-slate-200">
                    {result.comparison.map((part, index) => {
                        if (part.type === 'added') {
                            return <ins key={index} className="bg-green-200 dark:bg-green-900/50 text-green-800 dark:text-green-300 no-underline rounded px-1">{part.text}</ins>;
                        }
                        if (part.type === 'removed') {
                            return <del key={index} className="bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded px-1">{part.text}</del>;
                        }
                        return <span key={index}>{part.text}</span>;
                    })}
                </p>
                 <div className="mt-4 flex gap-4 text-sm">
                    <div className="flex items-center"><span className="w-4 h-4 rounded-sm bg-green-200 dark:bg-green-900/50 me-2"></span> نص مضاف</div>
                    <div className="flex items-center"><span className="w-4 h-4 rounded-sm bg-red-200 dark:bg-red-900/50 me-2"></span> نص محذوف</div>
                </div>
            </div>
        )
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-amber-500 dark:text-amber-400">أداة مقارنة النصوص</h2>
            <p className="text-center text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">أدخل نصين وسيقوم الذكاء الاصطناعي بتحديد الاختلافات بينهما، مما يساعد على اكتشاف التغييرات أو الانتحال.</p>

            <div className="max-w-4xl mx-auto space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="text-a" className="block text-lg font-medium text-gray-700 dark:text-slate-300 mb-2">النص الأول (الأصلي)</label>
                        <div className="relative">
                            <textarea
                                id="text-a"
                                rows={10}
                                value={textA}
                                onChange={(e) => setTextA(e.target.value)}
                                maxLength={10000}
                                placeholder="الصق النص الأول هنا..."
                                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg p-3 pb-8 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                            />
                            <p className="absolute bottom-2 right-3 text-xs text-gray-500 dark:text-slate-400">
                                {textA.length} / 10000
                            </p>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="text-b" className="block text-lg font-medium text-gray-700 dark:text-slate-300 mb-2">النص الثاني (للمقارنة)</label>
                        <div className="relative">
                            <textarea
                                id="text-b"
                                rows={10}
                                value={textB}
                                onChange={(e) => setTextB(e.target.value)}
                                maxLength={10000}
                                placeholder="الصق النص الثاني هنا..."
                                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg p-3 pb-8 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                            />
                             <p className="absolute bottom-2 right-3 text-xs text-gray-500 dark:text-slate-400">
                                {textB.length} / 10000
                            </p>
                        </div>
                    </div>
                </div>
                
                <button
                    onClick={handleCompare}
                    disabled={isLoading}
                    className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all transform active:scale-95 flex justify-center items-center gap-3"
                >
                    {isLoading ? <Spinner /> : 'قارن بين النصين'}
                </button>
            </div>
            
            {error && <p className="text-red-600 dark:text-red-400 text-center mt-4">{error}</p>}

            {isLoading && (
                <div className="mt-6 flex justify-center">
                    <Spinner size={10} />
                </div>
            )}

            {result && (
                <div className="mt-8 max-w-4xl mx-auto">
                    {renderResult()}
                </div>
            )}
        </div>
    );
};
