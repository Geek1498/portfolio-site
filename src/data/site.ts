// Site-wide details. Fill in email, bookingUrl and formEndpoint before going live.
export const site = {
	name: 'Simba Masarakufa',
	role: 'Full-Stack Developer',
	// The address visitors see and the contact form falls back to. Leave empty to hide it.
	email: 'simbamasar4@gmail.com',
	github: 'https://github.com/Geek1498',
	linkedin: 'https://zw.linkedin.com/in/simbarashe-masarakufa',
	// A Cal.com or Calendly link. Leave empty and "Let's talk" goes to the contact page.
	bookingUrl: '',
	// A form service endpoint (for example Formspree) that emails each enquiry to you.
	// Leave empty and the form opens the visitor's email app with the enquiry filled in.
	formEndpoint: '',
};

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
