import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ServiceContainer from '../services/ServiceContainer';
import { Stats } from '../models/Stats';
import Loading from '../components/Loading';
import EarningsByMonthStats from '../components/stats/EarningsByMonthStats';
import GigsByMonthStats from '../components/stats/GigsByMonthStats';
import TopPayerStats from '../components/stats/TopPayerStats';

function GigStats() {
    const [stats, setStats] = useState<Stats | null>(null);
    const { year } = useParams();
    const statsService = ServiceContainer.getStatsService();

    useEffect(() => {
        if (!year) return;
        const controller = new AbortController();
        const fetchStats = async () => {
            try {
            const statsService = ServiceContainer.getStatsService();
            const data = await statsService.getStats(Number(year), controller.signal);
            setStats(data);
        } catch (err: any) {
            if (err.name !== 'AbortError') {
                console.error(err);
            }
        }
        };
        fetchStats();

        return () => {
        controller.abort();
    };
    
    }, [year]);

    if (!stats) {
        return <Loading />;
    }

    return (
        <>
            <h2 style = {{ marginBottom: 50 }}>Gig Stats</h2>
            <EarningsByMonthStats earningsByMonth={stats.EarningsByMonth} totalEarnings={stats.EarningsThisYear} />
            <GigsByMonthStats gigsByMonth={stats.MonthlyGigTally} totalGigs={stats.GigCount} />
            <TopPayerStats topPayers={stats.EarningsByPayer} />
        </>
    )
}

export default GigStats;
