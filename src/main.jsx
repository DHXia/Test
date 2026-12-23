import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const videoUrl =
  import.meta.env.VITE_VIDEO_URL ||
  "https://github.com/DHXia/Test/releases/latest/download/product-demo.webm";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.2 10h11.6M10.2 4.4l5.6 5.6-5.6 5.6" />
    </svg>
  );
}

function App() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="产品演示首页">
          <span className="brand-mark">P</span>
          <span>产品演示</span>
        </a>
        <nav aria-label="主导航">
          <a href="#intro">产品介绍</a>
          <a href="#how">快速上手</a>
          <a className="nav-cta" href="#contact">
            联系我们 <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> PRODUCT OVERVIEW</p>
            <h1>
              好的体验，
              <br />
              <span>一看便知。</span>
            </h1>
            <p className="hero-description">
              不妨先看一段演示。从核心功能到实际操作，花一点时间，了解产品如何融入你的工作与生活。
            </p>
            <a className="button button-dark" href="#demo">
              观看产品演示 <ArrowIcon />
            </a>
            <div className="hero-note">
              <span className="note-line" />
              简单了解 · 即刻开始
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-card">
              <span className="art-card-label">MAKE IT SIMPLE</span>
              <span className="art-card-line" />
              <span className="art-card-line short" />
              <span className="art-card-dot" />
            </div>
            <span className="art-caption">A clearer way forward</span>
          </div>
        </section>

        <section className="demo-section" id="demo">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / WATCH</p>
              <h2>先看一眼，<em>再深入了解。</em></h2>
            </div>
            <p>产品演示视频<br />直观了解产品的主要体验</p>
          </div>
          <div className="video-frame">
            {!videoFailed ? (
              <video
                controls
                playsInline
                preload="metadata"
                onError={() => setVideoFailed(true)}
                aria-label="产品演示视频"
              >
                <source src={videoUrl} type="video/webm" />
                您的浏览器不支持 HTML 视频播放。
              </video>
            ) : (
              <div className="video-placeholder">
                <div className="placeholder-play" aria-hidden="true">▶</div>
                <p className="placeholder-title">演示视频即将上线</p>
                <p>
                  将视频文件上传到 GitHub Release，并命名为{" "}
                  <code>product-demo.webm</code>，此处会自动播放。
                </p>
                <a
                  href="https://github.com/DHXia/Test/releases"
                  target="_blank"
                  rel="noreferrer"
                >
                  查看项目 Releases <ArrowIcon />
                </a>
              </div>
            )}
            <span className="video-tag">PRODUCT FILM&nbsp; / &nbsp;01</span>
          </div>
        </section>

        <section className="intro-section" id="intro">
          <div className="intro-title">
            <p className="eyebrow">02 / THE IDEA</p>
            <h2>把复杂的事，<br />变得简单一点。</h2>
          </div>
          <div className="intro-content">
            <p className="intro-lead">
              每个好产品，都从理解真实需求开始。
            </p>
            <p className="intro-body">
              我们希望用清晰、顺手的体验，帮助你更轻松地完成每一步。这里可以介绍产品解决的问题、适合的人群，以及它带来的不同。
            </p>
            <div className="feature-grid">
              <article className="feature">
                <span className="feature-number">01</span>
                <h3>清晰直观</h3>
                <p>重要信息一目了然，上手不必花太多时间。</p>
              </article>
              <article className="feature">
                <span className="feature-number">02</span>
                <h3>专注核心</h3>
                <p>围绕实际需求设计，让每个功能都有用处。</p>
              </article>
              <article className="feature">
                <span className="feature-number">03</span>
                <h3>持续改进</h3>
                <p>倾听使用反馈，让产品跟着真实需求成长。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="steps-section" id="how">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / GET STARTED</p>
              <h2>三步，开始体验。</h2>
            </div>
            <p>不需要复杂准备<br />按照简单步骤开始即可</p>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon">↗</div>
              <h3>了解产品</h3>
              <p>观看上方演示，了解产品的主要功能与使用场景。</p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon">◎</div>
              <h3>开始尝试</h3>
              <p>按照产品内的提示完成初始设置，熟悉基本操作。</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon">✳</div>
              <h3>告诉我们</h3>
              <p>分享你的体验和建议，一起让产品变得更好。</p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="eyebrow">04 / SAY HELLO</p>
            <h2>有想法，<br />欢迎聊聊。</h2>
          </div>
          <div className="contact-copy">
            <p>想了解更多、提出建议，或只是打个招呼？欢迎通过 GitHub 与我们联系。</p>
            <a
              className="button button-light"
              href="https://github.com/DHXia/Test/issues"
              target="_blank"
              rel="noreferrer"
            >
              在 GitHub 联系我们 <ArrowIcon />
            </a>
          </div>
          <span className="contact-decoration" aria-hidden="true">✳</span>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">P</span>
          <span>产品演示</span>
        </a>
        <span>© {new Date().getFullYear()} 产品演示 · 用心做好每一次体验</span>
        <a href="https://github.com/DHXia/Test" target="_blank" rel="noreferrer">
          GitHub <ArrowIcon />
        </a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
