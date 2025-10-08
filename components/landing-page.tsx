"use client"

import * as React from 'react';
import { ArrowRight, Sparkles, BookOpen, BarChart3, Users, Zap, CheckCircle, Brain, GraduationCap, School, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

// You can replace these with your own illustrations or images.
// To do that, upload your SVG file and then import it like this:
// import YourIllustration from './your-illustration.svg';
// Then use it like this: <YourIllustration className="..."/>
// For JPG/PNG, use an <img /> tag with the src pointing to the public folder.
const TeacherIllustration = () => (
    <svg width="100%" height="100%" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <rect x="0" y="0" width="300" height="300" fill="url(#gradient-bg-teacher)" rx="20"/>
        <defs>
            <linearGradient id="gradient-bg-teacher" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#e0f7fa', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#e8eaf6', stopOpacity: 1}} />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
                <feOffset dx="0" dy="4" result="offsetblur"/>
                <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
                </feComponentTransfer>
                <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        <g transform="translate(50, 50)" style={{filter: 'url(#shadow)'}}>
            <path d="M50,10 L150,10 L150,150 L50,150 Z" fill="#ffffff" stroke="#90a4ae" strokeWidth="3" rx="10" />
            <path d="M60,25 h80" stroke="#37474f" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M60,40 h60" stroke="#546e7a" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M60,55 h80" stroke="#37474f" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="80" cy="90" r="15" fill="#81d4fa" stroke="#0288d1" strokeWidth="2"/>
            <path d="M80,105 v20" stroke="#0288d1" strokeWidth="2"/>
            <path d="M70,125 h20" stroke="#0288d1" strokeWidth="2"/>
            <path d="M70,110 l10,-10 l10,10" fill="none" stroke="#0288d1" strokeWidth="2" strokeLinecap="round"/>
            <g transform="translate(140, 70) scale(0.8)">
                <path d="M10,0 L40,0 L50,20 L0,20 Z" fill="#ffca28"/>
                <path d="M5,20 L45,20 L40,40 L10,40 Z" fill="#ffb300"/>
            </g>
        </g>
    </svg>
);

const StudentIllustration = () => (
    <svg width="100%" height="100%" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <rect x="0" y="0" width="300" height="300" fill="url(#gradient-bg-student)" rx="20"/>
        <defs>
            <linearGradient id="gradient-bg-student" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#f3e5f5', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#e8eaf6', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <g transform="translate(50, 50)" style={{filter: 'url(#shadow)'}}>
            <path d="M30,150 C30,80 170,80 170,150 Z" fill="#ffffff" stroke="#90a4ae" strokeWidth="3" />
            <circle cx="100" cy="80" r="25" fill="#ce93d8" stroke="#8e24aa" strokeWidth="2"/>
            <path d="M70,110 a30,10 0 1,0 60,0" fill="none" stroke="#8e24aa" strokeWidth="2" strokeLinecap="round"/>
            <path d="M20,10 L180,10 L100, -30 Z" fill="#fff3e0" stroke="#ffb74d" strokeWidth="2"/>
            <g transform="translate(85, -20)">
                <path d="M0,0 l15,10 l-15,10" fill="#ffb74d" />
            </g>
        </g>
    </svg>
);


export function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#" className="flex items-center space-x-2 mr-6">
              <School className="h-6 w-6 text-primary" />
              <span className="font-bold inline-block">EduQuizAI</span>
            </a>

            <div className="flex items-center space-x-6">
                <nav className="hidden md:flex items-center gap-6 text-sm">
                  <a href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Features</a>
                  <a href="#how-it-works" className="transition-colors hover:text-foreground/80 text-foreground/60">How It Works</a>
                  <a href="#for-teachers" className="transition-colors hover:text-foreground/80 text-foreground/60">For Teachers</a>
                  <a href="#for-students" className="transition-colors hover:text-foreground/80 text-foreground/60">For Students</a>
                </nav>

                <div className="hidden md:flex">
                     <Button onClick={onGetStarted} >Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </div>

                 <div className="md:hidden">
                    <Button onClick={() => setIsMenuOpen(!isMenuOpen)} variant="ghost" size="icon">
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                </div>
            </div>
        </div>
        {isMenuOpen && (
             <div className="md:hidden bg-white border-t">
                <nav className="flex flex-col items-center gap-4 p-4">
                    <a href="#features" onClick={()=>setIsMenuOpen(false)} className="transition-colors hover:text-foreground/80 text-foreground/60">Features</a>
                    <a href="#how-it-works" onClick={()=>setIsMenuOpen(false)} className="transition-colors hover:text-foreground/80 text-foreground/60">How It Works</a>
                    <a href="#for-teachers" onClick={()=>setIsMenuOpen(false)} className="transition-colors hover:text-foreground/80 text-foreground/60">For Teachers</a>
                    <a href="#for-students" onClick={()=>setIsMenuOpen(false)} className="transition-colors hover:text-foreground/80 text-foreground/60">For Students</a>
                    <Button onClick={() => { onGetStarted(); setIsMenuOpen(false); }} className="w-full mt-2">Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </nav>
            </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 px-4 bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
             <div className="absolute inset-0 bg-grid-gray-200/50 bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]" />
             <div className="container relative max-w-screen-xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-primary rounded-full text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 mr-2" />
                        AI-Powered Quiz Generation
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                        Transform Teaching with{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        AI-Generated Quizzes
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                        Create intelligent assessments in seconds, track student progress with powerful analytics, and revolutionize your classroom with EduQuizAI.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Button
                        onClick={onGetStarted}
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                        >
                        Get Started Free
                        <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                    </div>

                    <div className="relative hidden lg:block h-96">
                        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" />
                        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000" />
                         <div className="relative flex items-center justify-center h-full">
                            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-gray-100 transform rotate-3 hover:rotate-0 transition-transform duration-300 w-[350px] h-[350px]">
                                 <Brain className="w-full h-full text-blue-500 opacity-80" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28 px-4 bg-white">
            <div className="container max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Everything You Need for Modern Education
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Whether you're a teacher creating assessments or a student practicing for exams, EduQuizAI has the tools to help you succeed.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeatureCard
                icon={<Zap className="w-8 h-8 text-blue-600" />}
                title="AI Quiz Generation"
                description="Generate comprehensive quizzes from any topic, text, or PDF in seconds using advanced AI technology."
                />
                 <FeatureCard
                icon={<BookOpen className="w-8 h-8 text-indigo-600" />}
                title="Smart Question Bank"
                description="Build and manage your question library with intelligent organization and easy reusability."
                />

                <FeatureCard
                icon={<BarChart3 className="w-8 h-8 text-purple-600" />}
                title="Analytics Dashboard"
                description="Track student performance, identify learning gaps, and make data-driven decisions with detailed insights."
                />

                <FeatureCard
                icon={<Users className="w-8 h-8 text-pink-600" />}
                title="Class Management"
                description="Organize students into classes, assign quizzes seamlessly, and manage everything from one place."
                />

                <FeatureCard
                icon={<GraduationCap className="w-8 h-8 text-orange-600" />}
                title="Student Playground"
                description="Students can practice with AI-generated quizzes on any topic, anytime, for better exam preparation."
                />

                <FeatureCard
                icon={<CheckCircle className="w-8 h-8 text-green-600" />}
                title="Automated Grading"
                description="Save hours with AI-powered grading for multiple choice and short answer questions with instant feedback."
                />
            </div>
            </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-20 md:py-28 px-4 bg-gray-50/70">
            <div className="container max-w-screen-xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
                    <p className="text-lg text-gray-600">Get started in three simple steps</p>
                </div>
                <div className="relative">
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200" />
                    <div className="relative grid md:grid-cols-3 gap-12">
                         <StepCard
                            number="1"
                            title="Sign Up & Choose Role"
                            description="Create your free account and select whether you're a teacher or student to access your personalized dashboard."
                            icon={<Users className="w-10 h-10 text-blue-600" />}
                        />

                        <StepCard
                            number="2"
                            title="Generate or Join"
                            description="Teachers: Generate AI quizzes from any content. Students: Join classes and access assigned quizzes."
                            icon={<Sparkles className="w-10 h-10 text-indigo-600" />}
                        />

                        <StepCard
                            number="3"
                            title="Track & Improve"
                            description="Monitor progress with real-time analytics, get AI-powered feedback, and continuously improve learning outcomes."
                            icon={<BarChart3 className="w-10 h-10 text-purple-600" />}
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* For Teachers */}
        <section id="for-teachers" className="py-20 md:py-28 px-4 bg-white">
            <div className="container max-w-screen-xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">For Teachers: Better Assessments in Less Time</h2>
                        <div className="space-y-4">
                            <BenefitItem text="Upload PDFs, paste text, or enter topics to generate quizzes instantly." />
                            <BenefitItem text="Customize questions with multiple choice, true/false, and short answer formats." />
                            <BenefitItem text="Track student performance with detailed analytics and insights." />
                            <BenefitItem text="Manage multiple classes and assign quizzes with ease." />
                            <BenefitItem text="Save hours on quiz creation and grading every week." />
                        </div>
                    </div>
                     <div className="order-1 lg:order-2">
                        {/* Placeholder for Image/Video */}
                        <div className="bg-gray-100 rounded-2xl aspect-video flex items-center justify-center p-4">
                            <TeacherIllustration />
                        </div>
                         <p className="text-sm text-center mt-2 text-gray-500">To add an image, place it in the `public` folder and change the `src` below, e.g., `src="/my-teacher-image.png"`. <br/>For videos, use an `&lt;iframe&gt;` or `&lt;video&gt;` tag.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* For Students */}
        <section id="for-students" className="py-20 md:py-28 px-4 bg-gray-50/70">
            <div className="container max-w-screen-xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-2">
                        {/* Placeholder for Image/Video */}
                        <div className="bg-gray-100 rounded-2xl aspect-video flex items-center justify-center p-4">
                           <StudentIllustration />
                        </div>
                         <p className="text-sm text-center mt-2 text-gray-500">Replace this with your own student-focused image or video.</p>
                    </div>
                    <div className="order-1 lg:order-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">For Students: Practice Smarter, Not Harder</h2>
                        <div className="space-y-4">
                            <BenefitItem text="Access quizzes assigned by your teachers instantly." />
                            <BenefitItem text="Practice with AI-generated quizzes on any topic you want." />
                            <BenefitItem text="Get instant feedback and detailed explanations." />
                            <BenefitItem text="Track your progress and identify areas for improvement." />
                            <BenefitItem text="Prepare for exams with unlimited practice opportunities." />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 px-4 bg-gradient-to-r from-blue-600 to-indigo-700">
            <div className="container max-w-screen-md mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
                Ready to Transform Your Learning Experience?
            </h2>
            <p className="text-lg text-blue-100 mb-10">
                Join thousands of teachers and students already using EduQuizAI to make education more effective and engaging.
            </p>

            <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-200 px-10 py-6 text-lg font-semibold shadow-2xl hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
                Start Free Today
                <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <p className="mt-6 text-blue-200 text-sm">
                No credit card required. Get started in under 60 seconds.
            </p>
            </div>
        </section>
      </main>

       <footer className="bg-white border-t">
        <div className="container max-w-screen-xl mx-auto py-8 px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} EduQuizAI. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
      <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

function StepCard({ number, title, description, icon }: { number: string; title: string; description: string; icon: React.ReactNode }) {
  return (
     <div className="relative text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-br from-blue-600 to-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg border-4 border-white">
          {number}
        </div>
        <div className="mt-8 mb-4 flex justify-center">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
  )
}


function BenefitItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 mt-1">
        <CheckCircle className="w-6 h-6 text-green-500" />
      </div>
      <p className="text-gray-700 text-lg">{text}</p>
    </div>
  )
}