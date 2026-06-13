import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LandingPage from './LandingPage';

const renderLandingPage = () => {
  return render(
    <BrowserRouter>
      <LandingPage />
    </BrowserRouter>
  );
};

describe('LandingPage', () => {
  test('renders main heading', () => {
    renderLandingPage();
    expect(screen.getByText(/Your Exam Prep Wellness Companion/i)).toBeInTheDocument();
  });

  test('renders emergency banner', () => {
    renderLandingPage();
    expect(screen.getByText(/Need help right now/i)).toBeInTheDocument();
  });

  test('renders all exam quick select buttons', () => {
    renderLandingPage();
    const examButtons = ['NEET', 'JEE', 'CUET', 'CAT', 'GATE', 'UPSC', 'BOARD'];
    examButtons.forEach(exam => {
      expect(screen.getByText(exam)).toBeInTheDocument();
    });
  });

  test('renders features section', () => {
    renderLandingPage();
    expect(screen.getByText(/How We Help You/i)).toBeInTheDocument();
  });

  test('renders emergency support section', () => {
    renderLandingPage();
    expect(screen.getByText(/Emergency Support/i)).toBeInTheDocument();
  });
});
