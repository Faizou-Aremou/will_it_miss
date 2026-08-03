import React from 'react';
import { render, screen } from '@testing-library/react';
import Orbital from './Orbital';

const props = {
  name: '(2020 AB1)',
  is_potentially_hazardous_asteroid: true,
  close_approach_data: [
    {
      orbiting_body: 'Earth',
      epoch_date_close_approach: 1596219600000,
      miss_distance: { miles: '1234567' },
      relative_velocity: { miles_per_hour: '45000' },
    },
  ],
  nasa_jpl_url: 'https://ssd.jpl.nasa.gov/sbdb.cgi?sstr=2020AB1',
};

describe('Orbital', () => {
  it('strips parentheses from the name', () => {
    render(<Orbital {...props} />);
    expect(
      screen.getByRole('heading', { name: '2020 AB1' })
    ).toBeInTheDocument();
  });

  it('applies the is-hazard class when hazardous', () => {
    const { container } = render(<Orbital {...props} />);
    expect(container.firstChild).toHaveClass('is-hazard');
    expect(screen.getByText('YES 😱')).toBeInTheDocument();
  });

  it('applies the no-hazard class when not hazardous', () => {
    const { container } = render(
      <Orbital {...props} is_potentially_hazardous_asteroid={false} />
    );
    expect(container.firstChild).toHaveClass('no-hazard');
    expect(screen.getByText('nope')).toBeInTheDocument();
  });

  it('links out to the NASA JPL page', () => {
    render(<Orbital {...props} />);
    const link = screen.getByRole('link', { name: /find out more/i });
    expect(link).toHaveAttribute('href', props.nasa_jpl_url);
    expect(link).toHaveAttribute('target', '_blank');
  });
});
