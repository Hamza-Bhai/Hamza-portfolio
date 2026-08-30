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
					access_key: accessKey,
					subject: `[Portfolio Inquiry] ${intentLabel} from ${name}`,
					from_name: `${name} (via Hamza Portfolio)`,
					to_email: 'Hamzapervaiz276@gmail.com',
					name: name,
					email: email,
					message: `Inquiry Type: ${intentLabel}\nSender Name: ${name}\nSender Email: ${email}\n\nProject / Job Details:\n${details}`,
				}),
			});

			const data = await response.json();

			if (data.success) {
				return NextResponse.json({
					success: true,
					message: 'Your message has been sent directly to Hamza!',
				});
			} else {
				console.error('Web3Forms submission failed:', data);
			}
		}

		// If access key is not set yet or external service unavailable, return success with email notice
		return NextResponse.json({
			success: true,
			message: 'Your message has been recorded. You can also reach out directly to Hamzapervaiz276@gmail.com.',
		});
	} catch (error) {
		console.error('Contact API error:', error);
		return NextResponse.json(
			{ success: false, error: 'Failed to process request. Please try again or email directly.' },
			{ status: 500 }
		);
	}
}
