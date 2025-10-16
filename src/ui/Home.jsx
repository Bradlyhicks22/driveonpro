import React from 'react'

export default function Home(){
  return (
    <section className="container">
      <div className="text-center py-16 md:py-20">
        <div className="pill mx-auto">🔧</div>
        <h1 className="text-[clamp(2.2rem,4.8vw,3.6rem)] leading-tight font-extrabold tracking-tight mt-2">
          Mobile Mechanics in Oklahoma City
        </h1>
        <p className="text-slate-600 text-[clamp(1.05rem,1.5vw,1.2rem)] mt-2">
          Fast, honest, on-site repairs across the OKC Metro.
        </p>
        <div className="row justify-center gap-3 mt-4">
          <a className="btn btn-primary" href="#request">Request Quote</a>
          <a className="btn btn-outline" href="#find">Find a Mechanic</a>
        </div>
      </div>

      <section className="card text-center my-10">
        <div className="stack">
          <div className="pill mx-auto">📱</div>
          <h2 className="text-2xl font-semibold">Access DriveON Pro Like an App</h2>
          <p className="text-slate-600">Save this page to your home screen for instant access.</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="card">
              <strong>iPhone / Safari</strong>
              <p className="text-slate-600 mt-2">Share → Add to Home Screen.</p>
            </div>
            <div className="card">
              <strong>Android / Chrome</strong>
              <p className="text-slate-600 mt-2">⋮ menu → Add to Home screen.</p>
            </div>
            <div className="card">
              <strong>Service Area</strong>
              <p className="text-slate-600 mt-2">OKC, Edmond, Moore, Norman, Yukon, Midwest City.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center my-12">
        <h3 className="text-xl font-semibold">Ready to Get Started?</h3>
        <p className="text-slate-600">Request a quote or find a mechanic in your area.</p>
        <div className="row justify-center gap-3 mt-2">
          <a className="btn btn-primary" href="#request">Request Quote</a>
          <a className="btn btn-outline" href="#find">Find a Mechanic</a>
        </div>
      </section>
    </section>
  )
}
