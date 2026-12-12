/*
	Version française / anglaise.
	- Chaque élément à traduire porte un attribut data-i18n="clé" dans index.html.
	- Le français reste dans le HTML (il est lu au chargement de la page).
	- L'anglais est dans l'objet EN ci-dessous : pour corriger une traduction, modifie-la ici.
	- Le choix du visiteur est mémorisé (localStorage) pour ses prochaines visites.
*/
(function () {
	'use strict';

	var EN = {
		title: 'Showcase website',
		nav_home: 'Home', nav_studies: 'Studies', nav_goal: 'Career goal', nav_projects: 'Projects',
		nav_portfolio: 'Portfolio', nav_skills: 'Skills', nav_contact: 'Contact',

		banner: '2nd-year student in the <a href="https://www.onisep.fr/ressources/univers-formation/formations/post-bac/but-techniques-de-commercialisation-parcours-business-international-achat-et-vente">BUT TC</a> program (Bachelor of Technology in Marketing and Sales), specialising in digital marketing, e-business and entrepreneurship.',

		studies_h: 'My studies',
		studies_p: 'The BUT Techniques de Commercialisation is a three-year programme that builds skills in marketing, sales, communication and negotiation. It combines theoretical teaching with professional simulations, projects and internships. The Digital Marketing, E-business and Entrepreneurship specialisation deepens skills related to digital technology and online commerce.',

		goal_h: 'My career goal',
		goal_p: 'My career goal is to work in digital marketing. I want to develop my skills in digital communication, social media management, content creation and marketing strategy, in order to help companies grow and gain visibility online, notably through digital communication.',
		cv_btn: 'My resume', lm_btn: 'My cover letter',

		projects_h: 'My projects',
		projects_p: 'During my studies, I took part in several group projects covering the design of marketing strategies, the creation of digital communication campaigns and product development. This work let me put into practice the theory learned throughout my course, develop my creativity and improve my project management and teamwork skills.',

		pf_h: 'My portfolio',
		pf_p: 'This portfolio presents a selection of my work, projects and achievements throughout my journey. It highlights the skills I have gained, my progress and my ability to apply my knowledge across several real projects.',

		a1_h: 'Sales Project',
		a1_p: 'A SAE (learning and assessment project) in the form of a simulated fictional company, in which we had to build accounting spreadsheets in Excel and trade with other players on the market so as not to go bankrupt.',
		a1_a: 'View the document',
		a2_h: 'Seminar logo 2026',
		a2_p: 'I designed this logo on Canva for the 2026 seminar held at the IUT, where we met professionals who presented different career sectors.',
		a2_a: 'View the image',
		a3_h: 'GIMP',
		a3_p: 'This is a practical assignment from my first-year IT course and part of the final assessment, aimed at applying our photo and video editing skills.',
		a3_a: 'Watch the GIF',
		a4_h: 'My HTML website',
		a4_p: 'I built this site for an IT assessment. The project was to apply our HTML skills by creating a website on a given topic.',
		a4_a: 'Visit the website',
		a5_h: 'My internship',
		a5_p: 'This is the internship report written to review the 2 weeks spent in a company and list all the tasks I carried out.',
		a5_a: 'Download my internship report',
		a6_h: 'Job description sheet',
		a6_p: 'For a “Professional Project” course assignment, we had to be creative and build a job description sheet from a given list of occupations. I chose to create it with Canva, a tool I know very well.',
		a6_a: 'View the sheet',

		skills_h: 'Skills and background',
		skills_col_h: 'Skills',
		grp1_h: 'Marketing and sales',
		tag_digital: 'Digital marketing', tag_comm: 'Digital communication', tag_social: 'Social media',
		tag_content: 'Content creation', tag_sales: 'Sales and negotiation', tag_strategy: 'Marketing strategy',
		grp2_h: 'Organisation and tools',
		tag_project: 'Project management', tag_team: 'Teamwork',
		path_col_h: 'Academic and professional background',
		p1_t: 'First year of the BUT TC :',
		p1_d: 'Foundations in marketing, sales and communication, including a photo and video editing assignment in GIMP.',
		p2_t: 'Student Job :',
		p2_d: 'Two months in a company.',
		p3_t: 'Second year of the BUT TC (in progress) :',
		p3_d: 'Specialisation in digital marketing, e-business and entrepreneurship: digital tools and online commerce.',

		contact_h: 'Contact me',
		contact_p: 'If you would like to get in touch, here is the essential information.',
		networks_btn: 'My social media'
	};

	var els = document.querySelectorAll('[data-i18n]');
	var btn = document.getElementById('lang-switch');
	var FR = {};
	var current = 'fr';

	// On mémorise le texte français tel qu'il est écrit dans le HTML.
	Array.prototype.forEach.call(els, function (el) {
		FR[el.getAttribute('data-i18n')] = el.innerHTML;
	});

	function setLang(lang) {
		var dict = (lang === 'en') ? EN : FR;

		Array.prototype.forEach.call(els, function (el) {
			var key = el.getAttribute('data-i18n');
			if (dict[key] !== undefined) el.innerHTML = dict[key];
		});

		document.documentElement.lang = lang;
		current = lang;

		if (btn) {
			btn.textContent = (lang === 'en') ? 'FR' : 'EN';
			btn.setAttribute('aria-label', (lang === 'en') ? 'Passer le site en français' : 'Switch the site to English');
		}

		try { localStorage.setItem('langue', lang); } catch (e) {}
	}

	if (btn) {
		btn.addEventListener('click', function (event) {
			event.preventDefault();
			setLang(current === 'fr' ? 'en' : 'fr');
		});
	}

	var saved = null;
	try { saved = localStorage.getItem('langue'); } catch (e) {}
	setLang(saved === 'en' ? 'en' : 'fr');
})();
