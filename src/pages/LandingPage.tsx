import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-emerald-100 rounded-full text-emerald-600 shadow-sm">
            <Leaf className="w-12 h-12" />
          </div>
        </div>
        
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Design better plant science experiments.
        </h1>
        
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          PhytoPlan helps students and researchers structure experiments, choose suitable designs, organize treatments, generate randomized layouts, and prepare data collection sheets.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link to="/new">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 bg-emerald-600 hover:bg-emerald-700 shadow-md">
              Start Planning Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link to="/templates">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 border-slate-300 text-slate-700 hover:bg-slate-100">
              Browse Templates
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 text-left">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Smart Design Engine</h3>
            <p className="text-slate-600 text-sm">Get rule-based recommendations for CRD, RCBD, and Factorial designs based on your setting.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <CheckCircle2 className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Automated Layouts</h3>
            <p className="text-slate-600 text-sm">Instantly generate scientifically valid randomized treatment assignments for your plots or pots.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <CheckCircle2 className="w-8 h-8 text-purple-500 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Export Ready</h3>
            <p className="text-slate-600 text-sm">Download your complete experiment plan and pre-formatted data collection sheets as CSV.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
