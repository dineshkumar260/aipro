import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, FileText, BarChart, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-100/20">
        <div className="mx-auto max-w-7xl pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:pt-32">
          <div className="px-6 lg:px-0 lg:pt-4">
            <div className="mx-auto max-w-2xl">
              <div className="max-w-lg">
                <div className="mt-24 sm:mt-32 lg:mt-16">
                  <a href="#" className="inline-flex space-x-6">
                    <span className="rounded-full bg-blue-600/10 px-3 py-1 text-sm font-semibold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/10">
                      Latest Updates
                    </span>
                    <span className="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-gray-600">
                      <span>Just shipped v1.0</span>
                    </span>
                  </a>
                </div>
                <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  Ace Your Next Interview with AI
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Upload your resume, get customized questions, and practice with our voice-enabled AI interviewer. Receive instant feedback to improve your skills.
                </p>
                <div className="mt-10 flex items-center gap-x-6">
                  <Link
                    to="/register"
                    className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Start Practicing Free
                  </Link>
                  <Link to="/login" className="text-sm font-semibold leading-6 text-gray-900 flex items-center gap-1">
                    Log in <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 sm:mt-24 md:mx-auto md:max-w-2xl lg:mx-0 lg:mt-0 lg:w-screen flex items-center justify-center">
            {/* Placeholder for illustration */}
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl ring-1 ring-gray-900/10 p-8">
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                   <Mic className="text-blue-600 w-6 h-6" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-gray-900">AI Interviewer</h3>
                   <p className="text-sm text-gray-500">Listening to your answer...</p>
                 </div>
              </div>
              <div className="space-y-4">
                <div className="h-2 bg-gray-200 rounded-full w-3/4 animate-pulse"></div>
                <div className="h-2 bg-gray-200 rounded-full w-full animate-pulse"></div>
                <div className="h-2 bg-gray-200 rounded-full w-5/6 animate-pulse"></div>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                <span className="text-sm font-medium text-green-600">Score: 8.5/10</span>
                <span className="text-xs text-gray-400">Feedback Ready</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white sm:h-32" />
      </div>

      {/* Features Section */}
      <div className="mx-auto mt-8 max-w-7xl px-6 sm:mt-16 lg:px-8 mb-24">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Practice Faster</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to succeed
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            <div className="relative pl-16">
              <dt className="text-base font-semibold leading-7 text-gray-900">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                  <FileText className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                Resume Parsing
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                Upload your resume and our AI automatically extracts your skills to generate relevant questions.
              </dd>
            </div>
            <div className="relative pl-16">
              <dt className="text-base font-semibold leading-7 text-gray-900">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                  <Mic className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                Voice Answers
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                Practice speaking naturally. Our platform converts your voice to text for accurate AI evaluation.
              </dd>
            </div>
            <div className="relative pl-16">
              <dt className="text-base font-semibold leading-7 text-gray-900">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                  <BarChart className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                Detailed Analytics
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                Track your progress over time with scores and specific feedback on how to improve your answers.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Home;
