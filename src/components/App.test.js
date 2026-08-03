import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

const hazard = {
  id: '1',
  name: '(2024 AB1)',
  is_potentially_hazardous_asteroid: true,
  close_approach_data: [
    {
      orbiting_body: 'Earth',
      epoch_date_close_approach: 1704171600000,
      miss_distance: { miles: '1234567' },
      relative_velocity: { miles_per_hour: '45000' },
    },
  ],
  nasa_jpl_url: 'https://ssd.jpl.nasa.gov/sbdb.cgi?sstr=2024AB1',
};

const safe = {
  ...hazard,
  id: '2',
  name: '(2024 CD2)',
  is_potentially_hazardous_asteroid: false,
};

beforeEach(() => {
  jest.useFakeTimers().setSystemTime(new Date('2024-01-01T12:00:00Z'));
});

afterEach(() => {
  jest.useRealTimers();
  delete global.fetch;
});

describe('App', () => {
  it('shows a loading message while fetching', () => {
    global.fetch = jest.fn(() => new Promise(() => {}));
    render(<App />);
    expect(
      screen.getByText(/Getting data from NASA right now/)
    ).toBeInTheDocument();
  });

  it('renders each near-earth object once data has loaded', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            near_earth_objects: {
              '2024-01-02': [hazard, safe],
            },
          }),
      })
    );

    render(<App />);

    await waitFor(() =>
      expect(screen.getByText('2024 AB1')).toBeInTheDocument()
    );
    expect(screen.getByText('2024 CD2')).toBeInTheDocument();
    expect(document.title).toBe('1 potential HAZARDS 😱');
  });

  it('sets a reassuring title when nothing is hazardous', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            near_earth_objects: {
              '2024-01-02': [safe],
            },
          }),
      })
    );

    render(<App />);

    await waitFor(() =>
      expect(screen.getByText('2024 CD2')).toBeInTheDocument()
    );
    expect(document.title).toBe('0 potential HAZARDS 👍');
  });
});
