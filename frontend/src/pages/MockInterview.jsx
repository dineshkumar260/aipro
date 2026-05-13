import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Mic, Square, CheckCircle, ChevronRight, Loader2 } from 'lucide-react';

const MockInterview = () => {
  const [interview, setInterview] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [finished, setFinished] = useState(false);
  
  const recognitionRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const interviewId = searchParams.get('id');

  useEffect(() => {
    if (interviewId) {
      fetchInterview();
    }
  }, [interviewId]);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript((prev) => prev + currentTranscript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };
    } else {
      console.warn("Speech Recognition API not supported in this browser.");
    }

    return () => {
      if (recognitionRef.current && isRecording) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const fetchInterview = async () => {
    try {
      const res = await api.get(`/interviews/${interviewId}`);
      setInterview(res.data);
      // Find the next unanswered question
      const nextQ = res.data.answers.length;
      if (nextQ >= res.data.questions.length) {
        setFinished(true);
      } else {
        setCurrentIndex(nextQ);
      }
    } catch (err) {
      console.error(err);
      navigate('/dashboard');
    }
  };

  const startRecording = () => {
    setTranscript('');
    setIsRecording(true);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const submitAnswer = async () => {
    if (!transcript) return;
    setSubmitting(true);
    try {
      const res = await api.post(`/interviews/${interviewId}/submit`, {
        questionIndex: currentIndex,
        answerText: transcript
      });
      setEvaluationResult(res.data.evaluation);
    } catch (err) {
      console.error(err);
      alert('Error submitting answer');
    } finally {
      setSubmitting(false);
    }
  };

  const nextQuestion = () => {
    setEvaluationResult(null);
    setTranscript('');
    if (currentIndex + 1 < interview.questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setFinished(true);
    }
  };

  if (!interview) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>;
  }

  if (finished) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Interview Completed!</h2>
        <p className="text-gray-600 mb-8">You have successfully completed this mock interview.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const currentQ = interview.questions[currentIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-500">Question {currentIndex + 1} of {interview.questions.length}</span>
          <span className="text-sm font-medium text-blue-600">Expected Topics: {currentQ.expectedTopics.join(', ')}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${((currentIndex) / interview.questions.length) * 100}%` }}></div>
        </div>
      </div>

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        <div className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 leading-tight">
            "{currentQ.questionText}"
          </h2>

          {!evaluationResult ? (
            <div className="space-y-8">
              <div className="flex justify-center">
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="flex flex-col items-center justify-center w-32 h-32 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 hover:scale-105 transition-all shadow-sm ring-1 ring-blue-600/20"
                  >
                    <Mic className="w-10 h-10 mb-2" />
                    <span className="font-medium text-sm">Start Answering</span>
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="flex flex-col items-center justify-center w-32 h-32 rounded-full bg-red-50 text-red-600 hover:bg-red-100 hover:scale-105 transition-all shadow-sm ring-1 ring-red-600/20 animate-pulse"
                  >
                    <Square className="w-10 h-10 mb-2" />
                    <span className="font-medium text-sm">Stop</span>
                  </button>
                )}
              </div>

              <div className="bg-gray-50 rounded-xl p-6 min-h-[150px] border border-gray-100 relative">
                {transcript ? (
                  <p className="text-gray-700 leading-relaxed">{transcript}</p>
                ) : (
                  <p className="text-gray-400 text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    {isRecording ? 'Listening...' : 'Your answer will appear here...'}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={submitAnswer}
                  disabled={!transcript || submitting || isRecording}
                  className="bg-gray-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
                >
                  {submitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Evaluating...</> : 'Submit Answer'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-green-50 border border-green-100 rounded-xl p-6 flex items-start gap-4">
                <div className="bg-green-100 rounded-full p-2">
                  <span className="font-bold text-green-700 text-xl">{evaluationResult.score}/10</span>
                </div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">AI Feedback</h4>
                  <p className="text-green-800 text-sm leading-relaxed">{evaluationResult.feedback}</p>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button
                  onClick={nextQuestion}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 flex items-center gap-2 transition-colors"
                >
                  {currentIndex + 1 < interview.questions.length ? 'Next Question' : 'Finish Interview'} <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MockInterview;
