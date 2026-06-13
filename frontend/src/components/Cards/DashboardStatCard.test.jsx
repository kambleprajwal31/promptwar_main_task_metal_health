import { render, screen } from '@testing-library/react';
import DashboardStatCard from './DashboardStatCard';

describe('DashboardStatCard', () => {
  test('renders label and value', () => {
    render(<DashboardStatCard label="Stress Level" value="5/10" icon="😊" colorClass="bg-blue-100" />);
    expect(screen.getByText('Stress Level')).toBeInTheDocument();
    expect(screen.getByText('5/10')).toBeInTheDocument();
  });

  test('renders trend if provided', () => {
    render(
      <DashboardStatCard 
        label="Streak Days" 
        value="7" 
        icon="🔥" 
        colorClass="bg-orange-100"
        trend={{ positive: true, value: "2" }}
      />
    );
    expect(screen.getByText(/vs last week/i)).toBeInTheDocument();
  });
});
