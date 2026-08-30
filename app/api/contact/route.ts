import { NextResponse } from 'next/server';

export async function POST(request: Request) {
	try {
		let body: { name?: string; email?: string; intent?: string; details?: string };
		try {
			body = await request.json();
		} catch {
			return NextResponse.json(
				{ success: false, error: 'Invalid JSON request body.' },
				{ status: 400 }
			);
		}

		const { name, email, intent, details } = body;

		if (!name || !email || !details) {
			return NextResponse.json(
				{ success: false, error: 'Please provide name, email, and project details.' },
				{ status: 400 }
			);
		}

		// Basic email format check
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email.trim())) {
			return NextResponse.json(
				{ success: false, error: 'Please provide a valid email address.' },
				{ status: 400 }
			);
		}

		const intentLabel =
			intent === 'project'
				? 'New Project / Freelance Inquiry'
				: intent === 'hire'
				? 'Job Opportunity / Hiring Inquiry'
				: 'General Consulting Inquiry';

		const accessKey =
			process.env.WEB3FORMS_ACCESS_KEY ||
			process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

		if (!accessKey) {
			return NextResponse.json(
				{
					success: false,
					error:
						'WEB3FORMS_ACCESS_KEY environment variable is not configured on Vercel. Please add WEB3FORMS_ACCESS_KEY in Vercel Settings -> Environment Variables and redeploy.',
				},
				{ status: 400 }
			);
		}

		const payload = {
			access_key: accessKey.trim(),
			name: name.trim(),
			email: email.trim(),
			subject: `[Portfolio Inquiry] ${intentLabel} from ${name.trim()}`,
			from_name: `${name.trim()} (Portfolio)`,
			message: `Inquiry Type: ${intentLabel}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\nProject / Job Details:\n${details.trim()}`,
		};

		const response = await fetch('https://api.web3forms.com/submit', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Accept: 'application/json',
				'User-Agent':
					'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
				Origin: 'https://hamza-portfolio-blue.vercel.app',
				Referer: 'https://hamza-portfolio-blue.vercel.app/',
			},
			body: JSON.stringify(payload),
		});

		const resultText = await response.text();
		let resultData: { success?: boolean; message?: string };
		try {
			resultData = JSON.parse(resultText);
		} catch {
			resultData = { success: response.ok, message: resultText };
		}

		if (response.ok && resultData.success) {
			return NextResponse.json({
				success: true,
				message: 'Your message has been sent successfully!',
			});
		} else {
			console.error('Web3Forms response failure:', resultData);
			return NextResponse.json(
				{
					success: false,
					error:
						resultData.message ||
						'Web3Forms was unable to process the submission. Please check your Access Key.',
				},
				{ status: response.status >= 400 ? response.status : 400 }
			);
		}
	} catch (err: unknown) {
		const errorMessage = err instanceof Error ? err.message : String(err);
		console.error('Contact route error:', errorMessage);
		return NextResponse.json(
			{
				success: false,
				error: `Server Error: ${errorMessage}`,
			},
			{ status: 500 }
		);
	}
}

