/**
 * COMPONENT RENDERER
 * Generates HTML strings based on data
 */

const Components = {
    getIcon: (item) => {
        if (item.name === 'NextJS') {
            return `<svg viewBox="0 0 180 180" width="1em" height="1em" style="fill: ${item.color}; margin-bottom: 15px; font-size: 3rem;"><mask height="180" id="mask0" maskUnits="userSpaceOnUse" width="180" x="0" y="0" style="mask-type:alpha"><circle cx="90" cy="90" fill="black" r="90"></circle></mask><g mask="url(#mask0)"><circle cx="90" cy="90" data-circle="true" fill="black" r="90"></circle><path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="white"></path><rect fill="white" height="72" width="12" x="115" y="54"></rect></g></svg>`;
        }
        if (item.name === 'Svelte') {
            return `<svg viewBox="0 0 32 32" width="1em" height="1em" style="fill: ${item.color}; margin-bottom: 15px; font-size: 3rem;"><path d="M26.46 7.37a4.42 4.42 0 00-6.72-3.86l-9 5.2a4.42 4.42 0 00-1.76 5.61l.5.9a2.53 2.53 0 01-3.69 3.09l-2-.9a.74.74 0 00-1 .41l-1.07 3a.75.75 0 00.32.9L8.3 24.38a4.42 4.42 0 006.72 3.86l9-5.2a4.4 4.4 0 001.76-5.6l-.5-.9a2.53 2.53 0 013.69-3.09l2 .9a.74.74 0 001-.41l1.07-3a.75.75 0 00-.32-.9z M7.78 12.87a9 9 0 013.56-11.38l6.36-3.67a1.5 1.5 0 011.5 2.6l-6.36 3.67a6 6 0 00-2.37 7.59l.9 1.63a5.53 5.53 0 008.06 6.75l2-.89a.75.75 0 00-.63-1.38l-2 .9a4 4 0 01-5.87-4.9z" fill="${item.color}"></path></svg>`;
        }
        return `<i class="${item.icon} skill-icon" style="color: ${item.color || 'var(--text-main)'}; text-shadow: 0 0 20px ${item.color}60;"></i>`;
    },
    renderNav: () => {
        return `
            <div class="nav-wrapper">
                <nav class="floating-nav">
                    <a href="#hero" class="nav-link active">Home</a>
                    <a href="#about" class="nav-link">About</a>
                    <a href="#skills" class="nav-link">Skills</a>
                    <a href="#projects" class="nav-link">Proyek</a>
                </nav>
            </div>
        `;
    },
    renderHero: (data) => {
        return `
            <div class="container hero-wrapper">
                <div class="bento-grid">
                    
                    <!-- Title & Intro (Spans 8) -->
                    <div class="bento-card col-span-8 animate-slide-up" style="justify-content: center; min-height: 450px;">
                        <h3 style="color: var(--primary); letter-spacing: 2px; text-transform: uppercase; font-size: 0.85rem; margin-bottom: 20px;">
                            ${data.welcomeText}
                        </h3>
                        <h1 style="margin-bottom: 20px;">
                            ${data.subtitlePrefix} 
                            <span style="color: var(--primary); display: block;">${settings.profile.title}</span>
                        </h1>
                        <p style="max-width: 90%; margin-bottom: 30px; font-size: 1.2rem; color: var(--text-muted);">
                            ${data.description}
                        </p>
                        <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                            <a href="#projects" class="btn">Lihat Projek <i class="ri-arrow-right-line"></i></a>
                            <a href="#contact" class="btn btn-outline">Kontak Saya</a>
                        </div>
                    </div>

                    <!-- Profile Image (Spans 4) -->
                    <div class="bento-card col-span-4 animate-slide-up stagger-1 pl-0 pr-0" style="padding: 0; min-height: 450px;">
                        <div class="profile-img-container">
                             <img src="${settings.profile.avatar}" class="profile-img" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 24px; border: none;">
                             <div style="position: absolute; bottom: 0; left: 0; width: 100%; padding: 20px; background: linear-gradient(to top, black, transparent);">
                                <h3 style="color: white; font-size: 1.2rem;">${settings.profile.name}</h3>
                             </div>
                        </div>
                    </div>

                     <!-- Stats Row -->
                    <div class="bento-card col-span-3 tablet-col-1 animate-slide-up stagger-2" style="justify-content: center; align-items: center; text-align: center;">
                        <h2 style="color: var(--secondary); margin: 0; font-size: 3.5rem;">3+</h2>
                        <span style="color: var(--text-muted);">Years Experience</span>
                    </div>

                    <div class="bento-card col-span-3 tablet-col-1 animate-slide-up stagger-2" style="justify-content: center; align-items: center; text-align: center;">
                        <h2 style="color: var(--primary); margin: 0; font-size: 3.5rem;">20+</h2>
                        <span style="color: var(--text-muted);">Finished Projects</span>
                    </div>

                     <!-- Socials Mini-Grid -->
                    <div class="bento-card col-span-6 animate-slide-up stagger-2" style="flex-direction: row; align-items: center; justify-content: space-around;">
                        <a href="#" class="social-icon"><i class="ri-github-fill" style="font-size: 2.5rem;"></i></a>
                        <a href="#" class="social-icon"><i class="ri-linkedin-fill" style="font-size: 2.5rem; color: #0077b5;"></i></a>
                        <a href="#" class="social-icon"><i class="ri-instagram-fill" style="font-size: 2.5rem; color: #E1306C;"></i></a>
                        <a href="#" class="social-icon"><i class="ri-discord-fill" style="font-size: 2.5rem; color: #5865F2;"></i></a>
                    </div>
                </div>
            </div>
        `;
    },
    renderAbout: (data) => {
        return `
            <div class="container">
                <div class="bento-grid">
                    <div class="bento-card col-span-12">
                        <h2 style="margin-bottom: 20px;">About Me</h2>
                        <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-muted); padding-right: 0px;">
                            ${settings.profile.bio}
                        </p>
                        <div style="margin-top: 30px; display: flex; gap: 20px;">
                            <div class="btn btn-outline" style="border-radius: 12px; padding: 10px 20px;">
                                <i class="ri-map-pin-line"></i> Indonesia
                            </div>
                            <div class="btn btn-outline" style="border-radius: 12px; padding: 10px 20px;">
                                <i class="ri-time-line"></i> UTC+7
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    renderSkills: (skills) => {
        const categories = [
            { title: 'Languages', icon: 'ri-code-s-slash-line', items: skills.languages || [] },
            { title: 'Frameworks', icon: 'ri-stack-line', items: skills.frameworks || [] },
            { title: 'Creative', icon: 'ri-palette-line', items: skills.others || [] }
        ];
        
        return `
            <div class="container">
                <div class="skills-header">
                    <h2>Tools & Technologies</h2>
                    <p style="color: var(--text-muted); margin-top: 10px;">Technologies I work with daily</p>
                </div>
                
                <div class="skills-categories">
                    ${categories.map((cat, catIndex) => `
                        <div class="skill-category animate-slide-up" style="animation-delay: ${catIndex * 0.1}s;">
                            <div class="category-header">
                                <i class="${cat.icon}" style="color: var(--primary);"></i>
                                <h3>${cat.title}</h3>
                            </div>
                            <div class="skill-items">
                                ${cat.items.map((skill, i) => `
                                    <div class="skill-item" style="--delay: ${(catIndex * 0.15) + (i * 0.08)}s; --skill-color: ${skill.color};">
                                        <div class="skill-icon-wrapper">
                                            <i class="${skill.icon}"></i>
                                        </div>
                                        <span class="skill-name">${skill.name}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderProjects: (projects) => {
        return `
            <div class="container">
                <h2 style="margin-bottom: 40px; text-align: left;">Featured Projects</h2>
                <div class="bento-grid">
                   ${projects.map(proj => `
                        <div class="project-card col-span-6 animate-fade-in" style="min-height: 480px;">
                            <div class="border-beam"></div>
                            <div class="project-card-inner">
                                <div style="height: 280px; width: 100%; overflow: hidden; border-bottom: 1px solid var(--glass-border);">
                                    <img src="${proj.image}" style="width: 100%; height: 100%; object-fit: cover;" alt="${proj.title}">
                                </div>
                                <div style="padding: 30px; display: flex; flex-direction: column; flex-grow: 1;">
                                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                                        <h3 style="font-size: 1.5rem; margin: 0;">${proj.title}</h3>
                                        <a href="${proj.link}" target="_blank" style="background: rgba(255,255,255,0.1); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; color: white;">
                                            <i class="ri-arrow-right-up-line"></i>
                                        </a>
                                    </div>
                                    <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 20px; flex-grow: 1;">
                                        ${proj.description}
                                    </p>
                                    <div style="display: flex; flex-wrap: wrap;">
                                        ${proj.tags.map(tag => `<span class="tech-tag" style="background: rgba(255,255,255,0.03); border: none;">${tag}</span>`).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>
                   `).join('')}
                </div>
            </div>
        `;
    },

    renderFooter: () => {
        return `
            <div class="container" style="padding: 80px 20px; text-align: center; border-top: 1px solid var(--glass-border);">
                <h2 style="margin-bottom: 20px;">Let's Work Together</h2>
                <p style="color: var(--text-muted); margin-bottom: 40px; max-width: 500px; margin-left: auto; margin-right: auto; font-size: 1.1rem;">
                    Have an idea? I can help you translate it into a digital reality.
                </p>
                
                <a href="mailto:${settings.profile.email}" class="btn" style="margin-bottom: 50px;">
                    <i class="ri-mail-send-line"></i> ${settings.profile.email}
                </a>

                <div class="social-links" style="margin-bottom: 40px; display: flex; justify-content: center; gap: 30px;">
                     ${settings.social.map(s => `
                        <a href="${s.link}" target="_blank" class="social-icon" title="${s.name}" style="font-size: 1.5rem; color: ${s.color || 'var(--text-muted)'};">
                            <i class="${s.icon}"></i>
                        </a>
                    `).join('')}
                </div>
                
                <div style="width: 100%; height: 1px; background: linear-gradient(90deg, transparent, var(--glass-border), transparent); margin-bottom: 30px;"></div>

                <p style="font-size: 0.9rem; color: var(--text-muted);">
                    &copy; ${new Date().getFullYear()} ${settings.profile.name}. 
                    <span style="opacity: 0.5;">Values. Innovation. Execution.</span>
                </p>
            </div>
        `;
    }
};
