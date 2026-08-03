import React from 'react';
import { render, screen } from '@testing-library/react';
import formatNumber from 'format-number';
import format from 'date-fns/format';
import Passing from './Passing';

const formatter = formatNumber();

const sample = {
  orbiting_body: 'Earth',
  epoch_date_close_approach: 1596219600000,
  miss_distance: { miles: '1234567.89' },
  relative_velocity: { miles_per_hour: '45000.789' },
};

describe('Passing', () => {
  it('renders one line per close approach entry', () => {
    render(<Passing data={[sample, { ...sample, orbiting_body: 'Mars' }]} />);
    expect(screen.getByText(/Misses Earth tomorrow/)).toBeInTheDocument();
    expect(screen.getByText(/Misses Mars tomorrow/)).toBeInTheDocument();
  });

  it('formats the approach time, miss distance and speed', () => {
    render(<Passing data={[sample]} />);

    const expectedTime = format(
      sample.epoch_date_close_approach,
      'h:mmaaaa'
    );
    const expectedMiles = formatter(
      parseInt(sample.miss_distance.miles, 10)
    );
    const expectedSpeed = formatNumber({ truncate: 0 })(
      sample.relative_velocity.miles_per_hour
    );

    const line = screen.getByText(/Misses Earth tomorrow/);
    expect(line).toHaveTextContent(expectedTime);
    expect(line).toHaveTextContent(`by ${expectedMiles} miles`);
    expect(line).toHaveTextContent(`${expectedSpeed}mph`);
  });

  it('renders nothing when there are no close approaches', () => {
    const { container } = render(<Passing data={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
