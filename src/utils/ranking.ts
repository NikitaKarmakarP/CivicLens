export interface Scheme {
    id: string;
    title: string;
    description: string;
    category: string;
    incomeLimit: number;
    ageMin: number;
    deadline: string;
    popularityScore: number;
    region: string;
    benefits?: string[];
}

export interface UserProfile {
    income: number;
    age: number;
    state: string;
}

export interface RankedScheme extends Scheme {
    score: number;
}

export function rankSchemes(schemes: Scheme[], user: UserProfile): RankedScheme[] {
    const currentDate = new Date();

    // Calculate days left helper
    const getDaysLeft = (deadline: string) => {
        const deadlineDate = new Date(deadline);
        return Math.ceil((deadlineDate.getTime() - currentDate.getTime()) / (1000 * 3600 * 24));
    };

    return schemes
        .map(scheme => {
            let score = 0;

            // 1. Hard Eligibility Filters
            if (user.income > scheme.incomeLimit) return { ...scheme, score: -1 };
            if (user.age < scheme.ageMin) return { ...scheme, score: -1 };

            // 2. Ranking Algorithm

            // A. Need Score (30%): Lower income gets higher score relative to limit
            // If income is 0, score is max (30). If income == limit, score is 0.
            const incomeGapParams = (scheme.incomeLimit - user.income) / scheme.incomeLimit;
            score += Math.max(0, incomeGapParams * 30);

            // B. Location Priority (25%): Exact state match boosts score
            if (scheme.region === user.state) {
                score += 25;
            } else if (scheme.region === 'All India') {
                score += 15; // National schemes have slightly less priority than local specific ones? debatable.
            }

            // C. Urgency (25%): Approaching deadline gets boost
            const daysLeft = getDaysLeft(scheme.deadline);
            if (daysLeft < 0) return { ...scheme, score: -1 }; // Expired

            if (daysLeft <= 30) {
                // Linearly increase urgency score as days decrease from 30 to 0
                score += 25 * (1 - (daysLeft / 30));
            }

            // D. Popularity (20%): Social proof
            score += (scheme.popularityScore / 100) * 20;

            return { ...scheme, score };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);
}
