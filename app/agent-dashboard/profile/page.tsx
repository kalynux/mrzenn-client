import AgentProfile from '@/app/components/agent-profile/agent-profile';

interface AgentProfilePageProps {
    searchParams: Promise<{
        token?: string;
        tel?: string;
    }>;
}

export default async function AgentProfilePage({ searchParams }: AgentProfilePageProps) {
    const { token, tel } = await searchParams;
    return <AgentProfile token={token || ''} tel={tel || ''} />;
}
