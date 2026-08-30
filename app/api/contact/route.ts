import { NextResponse } from 'next/server';

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const { name, email, intent, details } = body;

		if (!name || !email || !details) {
			return NextResponse.json(
				{ success: false, error: 'Please provide name, email, and details.' },
				{ status: 400 }
			);
		}

		// Basic email format validation
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			return NextResponse.json(
				{ success: false, error: 'Please enter a valid email address.' },
				{ status: 400 }
			);
		}

		const intentLabel =
			intent === 'project'
				? 'New Project / Freelance Inquiry'
				: intent === 'hire'
				? 'Job Opportunity / Hiring Inquiry'
				: 'General Consulting Inquiry';

		// Web3Forms access key from environment variable or standard integration key
		const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

		if (accessKey) {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
				},
				body: JSON.stringify({
					access_key: accessKey.trim(),
					name: name.trim(),
					email: email.trim(),
					subject: `[Portfolio Inquiry] ${intentLabel} from ${name}`,
					from_name: `${name} (Portfolio Inquiry)`,
					message: `Inquiry Type: ${intentLabel}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${details}`,
				}),
			});

			const data = await response.json();

			if (data.success) {
				return NextResponse.json({
					success: true,
					message: 'Your message has been sent successfully!',
				});
			} else {
				console.error('Web3Forms returned failure:', data);
				return NextResponse.json(
					{ success: false, error: data.message || 'Failed to deliver message via provider.' },
					{ status: 400 }
				);
			}
		}

		if (!accessKey) {
			console.error('WEB3FORMS_ACCESS_KEY environment variable is not defined.');
			return NextResponse.json(
				{
					success: false,
					error: 'Email service configuration missing. Please ensure WEB3FORMS_ACCESS_KEY is set in Vercel and redeployed.',
				},
				{ status: 500 }
			);
		}
	} catch (error) {
		console.error('Contact API error:', error);
		return NextResponse.json(
			{ success: false, error: 'Failed to process request. Please try again or email directly.' },
			{ status: 500 }
		);
	}
}
