import React from 'react';
import { render, screen } from '@testing-library/react';
import Hazard from './Hazard';

describe('Hazard', () => {
  it('shows the hazard warning when yes is true', () => {
    render(<Hazard yes={true} />);
    expect(screen.getByText('YES 😱')).toBeInTheDocument();
  });

  it('shows "nope" when yes is false', () => {
    render(<Hazard yes={false} />);
    expect(screen.getByText('nope')).toBeInTheDocument();
  });
});
