/* 📊 DARKAIS DATA SCIENCE ACADEMY — CORE ENGINE */
const STORAGE_KEY = 'darkais_ds_progress';
const THEME_KEY = 'darkais_ds_theme';
const MUTE_KEY = 'darkais_ds_muted';

let isMuted = localStorage.getItem(MUTE_KEY) === 'true';
const audioCtx = (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playSound(type) {
    if (isMuted || !audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    
    if (type === 'success') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(523.25, now); osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now); osc.stop(now + 0.25);
    } else if (type === 'error') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(220, now); osc.frequency.linearRampToValueAtTime(110, now + 0.2);
        gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now); osc.stop(now + 0.25);
    } else if (type === 'ds') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(660, now); gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now); osc.stop(now + 0.12);
    }
}

function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'matrix';
    setTheme(saved);
}

function setTheme(theme) {
    document.body.classList.remove('theme-cyan', 'theme-purple', 'theme-gold');
    if (theme !== 'matrix') document.body.classList.add(`theme-${theme}`);
    localStorage.setItem(THEME_KEY, theme);
}

function toggleMute() {
    isMuted = !isMuted; localStorage.setItem(MUTE_KEY, isMuted);
    const btn = document.getElementById('muteBtn');
    if (btn) btn.innerText = isMuted ? '🔇' : '🔊';
}

function getProgress() {
    try {
        const d = localStorage.getItem(STORAGE_KEY);
        return d ? JSON.parse(d) : { completed: [], score: 0 };
    } catch(e) { return { completed: [], score: 0 }; }
}

function markLessonCompleted(id) {
    const p = getProgress();
    if (!p.completed.includes(id)) {
        p.completed.push(id); p.score += 100;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
        playSound('success');
    }
    updateProgressUI();
}

function updateProgressUI() {
    const TOTAL = 12;
    const p = getProgress();
    const count = p.completed.length;
    const pct = Math.round((count / TOTAL) * 100);
    const barEl = document.getElementById('globalProgressBar');
    const txtEl = document.getElementById('globalProgressText');
    if (barEl) barEl.style.width = `${pct}%`;
    if (txtEl) txtEl.innerText = `${pct}% (${count}/${TOTAL})`;
    p.completed.forEach(id => {
        const c = document.querySelector(`[data-lesson-id="${id}"]`);
        if (c) c.classList.add('completed');
        const s = document.querySelector(`[data-sidebar-id="${id}"]`);
        if (s) s.classList.add('done');
    });
}

const SEARCH_INDEX = [
    { title: "Course 01: Exploratory Data Analysis & Descriptive Statistics", url: "courses/01_eda_descriptive_stats.html", type: "Module", tags: "eda mean median variance standard deviation iqr skewness kurtosis" },
    { title: "Course 02: Inferential Statistics, P-Values & Hypothesis Testing", url: "courses/02_inferential_hypothesis.html", type: "Module", tags: "hypothesis testing p-value t-test anova chi-square type 1 error" },
    { title: "Course 03: Feature Engineering, Imputation & Scaling Transformations", url: "courses/03_feature_engineering_scaling.html", type: "Module", tags: "standardscaler minmax box-cox imputation one-hot target encoding" },
    { title: "Course 04: Linear & Polynomial Regression (OLS Derivations)", url: "courses/04_linear_polynomial_regression.html", type: "Module", tags: "linear regression ols normal equation r2 rmse gradient descent" },
    { title: "Course 05: Regularization (Ridge, Lasso, ElasticNet) & Bias-Variance", url: "courses/05_regularization_bias_variance.html", type: "Module", tags: "l1 lasso l2 ridge elasticnet bias variance tradeoff overfitting" },
    { title: "Course 06: Logistic Regression, ROC-AUC & Classification Metrics", url: "courses/06_logistic_classification_metrics.html", type: "Module", tags: "logistic regression sigmoid log odds roc-auc f1 score precision recall" },
    { title: "Course 07: Decision Trees, Information Gain & Random Forests", url: "courses/07_trees_random_forests.html", type: "Module", tags: "entropy gini impurity decision trees random forest bagging oob" },
    { title: "Course 08: Gradient Boosting Machines, XGBoost & LightGBM", url: "courses/08_gradient_boosting_xgboost.html", type: "Module", tags: "xgboost lightgbm gradient boosting residual fitting adaboost" },
    { title: "Course 09: Unsupervised Clustering: K-Means & DBSCAN", url: "courses/09_unsupervised_clustering_kmeans.html", type: "Module", tags: "k-means lloyd algorithm elbow silhouette dbscan density clustering" },
    { title: "Course 10: Dimensionality Reduction: PCA, SVD & Manifolds", url: "courses/10_dimensionality_reduction_pca.html", type: "Module", tags: "pca svd eigenvalues covariance matrix tsne umap" },
    { title: "Course 11: Time Series Forecasting (ARIMA & Stationarity)", url: "courses/11_time_series_forecasting.html", type: "Module", tags: "arima sarimax adf test stationarity acf pacf prophet" },
    { title: "Course 12: MLOps Pipelines, Model Drift & Production Serving", url: "courses/12_mlops_pipelines_deployment.html", type: "Module", tags: "mlops mlflow data drift concept drift fastapi docker pipelines" },
    { title: "📊 K-Means & Regression Sandbox", url: "sandbox.html", type: "Tool", tags: "k-means clustering regression canvas sandbox simulator" },
    { title: "🧮 Statistical Significance & P-Value Calculator", url: "calculator.html", type: "Tool", tags: "p-value calculator sample size z-score t-test" },
    { title: "🔥 Correlation Matrix & Multicollinearity Heatmap", url: "heatmap.html", type: "Tool", tags: "correlation heatmap vif multicollinearity pearson spearman" },
    { title: "🐬 SQL Query Analytics Sandbox", url: "sql.html", type: "Tool", tags: "sql query database analytics joins aggregations window functions" },
    { title: "🤖 Data Science Prompts Vault", url: "prompts.html", type: "Resource", tags: "chatgpt prompts data cleaning xgboost modeling" },
    { title: "🎓 Data Science Certification Diploma", url: "certificate.html", type: "Certificate", tags: "diploma certificate verification data scientist" },
    { title: "📖 Data Science & Statistics Dictionary", url: "glossary.html", type: "Reference", tags: "glossary dictionary statistics machine learning" }
];

function setupSpotlight() {
    let overlay = document.getElementById('spotlightOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'spotlightOverlay';
        overlay.className = 'spotlight-overlay';
        overlay.innerHTML = `
            <div class="spotlight-modal">
                <div class="spotlight-input-box">
                    <span>🔍</span>
                    <input type="text" id="spotlightSearchInput" class="spotlight-input" placeholder="Search statistics, XGBoost, PCA, clustering, MLOps... (Esc to close)">
                </div>
                <div class="spotlight-results" id="spotlightResultsList"></div>
                <div class="spotlight-footer">
                    <span>Use <strong>↑</strong> <strong>↓</strong> to navigate</span>
                    <span>Press <strong>Enter</strong> to select • <strong>Esc</strong> to close</span>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    const input = document.getElementById('spotlightSearchInput');
    const list = document.getElementById('spotlightResultsList');
    function openSpotlight() { overlay.classList.add('open'); input.value = ''; renderResults(''); input.focus(); }
    function closeSpotlight() { overlay.classList.remove('open'); }
    function renderResults(q) {
        const query = q.toLowerCase().trim();
        const matches = SEARCH_INDEX.filter(item => query === '' || item.title.toLowerCase().includes(query) || item.tags.toLowerCase().includes(query) || item.type.toLowerCase().includes(query)).slice(0, 7);
        const isInside = window.location.pathname.includes('/courses/');
        list.innerHTML = matches.map((m, idx) => {
            const url = isInside && !m.url.startsWith('courses/') ? `../${m.url}` : (isInside && m.url.startsWith('courses/') ? m.url.replace('courses/', '') : m.url);
            return `
                <div class="spotlight-item ${idx === 0 ? 'active' : ''}" onclick="window.location.href='${url}'">
                    <span>${m.title}</span>
                    <span class="item-type">${m.type}</span>
                </div>
            `;
        }).join('');
    }
    input.addEventListener('input', (e) => renderResults(e.target.value));
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.classList.contains('open') ? closeSpotlight() : openSpotlight(); }
        if (e.key === 'Escape' && overlay.classList.contains('open')) closeSpotlight();
    });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeSpotlight(); });
    const trigger = document.getElementById('searchTriggerBtn');
    if (trigger) trigger.addEventListener('click', openSpotlight);
}

function setupQuiz(correctIndex, explanation, lessonId) {
    const container = document.getElementById('quizBox');
    if (!container) return;
    const options = container.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quizFeedback');
    const submitBtn = document.getElementById('quizSubmitBtn');
    let selectedIdx = null;
    options.forEach((opt, idx) => {
        opt.addEventListener('click', () => {
            if (container.dataset.locked === 'true') return;
            options.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            selectedIdx = idx;
            if (submitBtn) submitBtn.disabled = false;
        });
    });
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (selectedIdx === null) return;
            container.dataset.locked = 'true';
            submitBtn.disabled = true;
            if (selectedIdx === correctIndex) {
                options[selectedIdx].classList.add('correct');
                feedback.className = 'quiz-feedback show success';
                feedback.innerHTML = `<strong>✓ Correct!</strong> ${explanation}`;
                markLessonCompleted(lessonId);
            } else {
                options[selectedIdx].classList.add('wrong');
                options[correctIndex].classList.add('correct');
                feedback.className = 'quiz-feedback show error';
                feedback.innerHTML = `<strong>✕ Incorrect.</strong> ${explanation}`;
                playSound('error');
            }
        });
    }
}

function copyCode(btn) {
    const pre = btn.closest('.code-block, .prompt-card')?.querySelector('pre code, .prompt-body');
    if (!pre) return;
    navigator.clipboard.writeText(pre.innerText).then(() => {
        const old = btn.innerText;
        btn.innerText = 'COPIED!';
        setTimeout(() => { btn.innerText = old; }, 2000);
        playSound('ds');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme(); updateProgressUI(); setupSpotlight();
    const muteBtn = document.getElementById('muteBtn');
    if (muteBtn) muteBtn.innerText = isMuted ? '🔇' : '🔊';
});
