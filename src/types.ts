// Minimal Home Assistant typings – only what this card actually uses.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  display_precision?: number;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  language: string;
  locale?: {
    language: string;
    number_format?: string;
    time_format?: string;
  };
  themes?: { themes: Record<string, Record<string, string>>; darkMode?: boolean };
  config?: { unit_system?: { temperature?: string }; latitude?: number; longitude?: number };
  connection: {
    subscribeMessage<T>(
      callback: (msg: T) => void,
      msg: Record<string, any>,
      options?: { resubscribe?: boolean },
    ): Promise<() => Promise<void>>;
    addEventListener?(event: "ready" | "disconnected" | "reconnect-error", cb: () => void): void;
    removeEventListener?(event: "ready" | "disconnected" | "reconnect-error", cb: () => void): void;
  };
  callWS<T>(msg: Record<string, any>): Promise<T>;
  callService(domain: string, service: string, data?: Record<string, any>, target?: Record<string, any>): Promise<any>;
}

export type ActionConfig =
  | { action: "none" }
  | { action: "more-info"; entity?: string }
  | { action: "toggle" }
  | { action: "toggle-compact" }
  | { action: "navigate"; navigation_path: string }
  | { action: "url"; url_path: string }
  | {
      action: "perform-action" | "call-service";
      perform_action?: string;
      service?: string;
      data?: Record<string, any>;
      service_data?: Record<string, any>;
      target?: Record<string, any>;
    }
  | { action: string; [key: string]: any };

export interface ColorStop {
  value: number;
  color: string;
}

export type FillGradient = "value" | "time";
export type ColorScaleMode = "gradient" | "step";
export type ValueDisplay = "primary" | "all" | "none";
export type LegendIcon = "dot" | "icon" | "none";
export type EndLabels = "none" | "value" | "icon" | "icon_value";

export interface EntityConfig {
  entity: string;
  /** Show this attribute instead of the state (e.g. the target temperature of a thermostat). */
  attribute?: string;
  /** Shaded min/max band around the line (overrides the card option). */
  band?: boolean;
  /** Overrides the card option peak_overflow */
  peak_overflow?: boolean;
  /** Min / avg / max below the value (overrides the card option). */
  show_extrema?: boolean;
  /** Always load the full raw history (every peak, more load); statistics are only a preview. */
  raw_history?: boolean;
  /** Font size of the value in px (overrides the card option). */
  font_size?: number;
  /** Text shown instead of "unavailable" (overrides the card option), e.g. "–". */
  unavailable_text?: string;
  name?: string;
  icon?: string;
  unit?: string;
  decimals?: number;
  color?: string;
  color_scale?: ColorStop[];
  color_scale_mode?: ColorScaleMode;
  /** Series with the same scale id share their y-axis. */
  scale?: string;
  min?: number;
  max?: number;
  fill?: boolean;
  /** Fill coloring with a color scale: `value` = by height (horizontal bands), `time` = by the value at each point in time (vertical bands). */
  fill_gradient?: FillGradient;
  line_width?: number;
  show_value?: boolean;
  show_graph?: boolean;
  /** Hide the entity completely (and do not load its history) while its value is below … */
  hide_below?: number;
  /** … or above this value. */
  hide_above?: number;
  hide_unavailable?: boolean;
  /** Alert (card glows) while the value is >= this … */
  alert_above?: number;
  /** … or <= this value. */
  alert_below?: number;
}

/** A pin on the time axis while `entity` is in one of the given states. */
export interface EventConfig {
  entity: string;
  /** state(s) to mark, default "on" */
  state?: string | string[];
  name?: string;
  icon?: string;
  color?: string;
  /** dotted vertical line into the graph (overrides the card option) */
  line?: boolean;
  /** show the pin icon for this event (overrides event_pins) */
  pin?: boolean;
}

export interface CardConfig {
  type: string;
  entities: EntityConfig[];
  name?: string;
  icon?: string;
  graph?: "line" | "none";
  detail?: 1 | 2;
  hours_to_show?: number;
  height?: number;
  smoothing?: boolean;
  /** Default `fill_gradient` for all entities. */
  fill_gradient?: FillGradient;
  value_display?: ValueDisplay;
  legend_icon?: LegendIcon;
  end_labels?: EndLabels;
  tooltip?: boolean;
  /** Start in compact mode (values only, no graph, no history loaded). */
  compact?: boolean;
  /** Compact mode: show the card icon. */
  compact_icon?: boolean;
  /** Compact mode: show the names of the entities. */
  compact_names?: boolean;
  /** Compact mode: faint graph in the background (loads the history). */
  compact_graph?: boolean;
  /** Compact mode: font size of the values in px (default 20). */
  compact_font_size?: number;
  /** Compact mode: font size of the card name in px. */
  compact_name_size?: number;
  /** Text shown instead of "unavailable" / "unknown", e.g. "–" (default: HA's translated state). */
  unavailable_text?: string;
  /** Event pins on the time axis (binary sensors, switches, any entity with discrete states). */
  events?: EventConfig[];
  /** Dotted vertical lines from the event pins into the graph (default true). */
  event_lines?: boolean;
  /** Scroll (one finger / mouse drag) and pinch-to-zoom (two fingers / Ctrl+wheel) in the graph */
  zoom?: boolean;
  /** With zoom: how far back you can scroll, in hours (default 168 = 7 days); that much history is loaded */
  zoom_hours?: number;
  /** Light mode for wall displays: no stars, no zoom, no `raw_history` (whatever else is configured) */
  wall_display?: boolean;
  /** Show how long the page has been running on this device and how often it crashed */
  session_log?: boolean;
  /** pin icons at the start of the events (default true); the bars always stay */
  event_pins?: boolean;
  /** Day/night shading behind the card (computed from the location in HA). */
  day_night?: boolean;
  /** Stars in the night areas (default true). */
  stars?: boolean;
  /** Sunrise / sunset markers (default true). */
  sun_times?: boolean;
  /** Colour of the night (default: dark blue). */
  night_color?: string;
  /** Strength of the night shading in % (default: 55 dark / 13 light theme). */
  night_opacity?: number;
  /** Colour of the morning glow (default orange) */
  dawn_color?: string;
  /** Colour of the evening glow (default pink) */
  dusk_color?: string;
  /** Strength of morning / evening glow in % (default 30 dark / 20 light, 0 = off) */
  twilight_opacity?: number;
  /** Optional tint for the day */
  day_color?: string;
  /** Strength of the day tint in % (default 8 dark / 6 light) */
  day_opacity?: number;
  /** Star brightness in % (default 80) */
  stars_brightness?: number;
  /** Share of twinkling stars in % (default 50) */
  stars_twinkle?: number;
  /** Star density in % (default 100) */
  stars_density?: number;
  /** Star colour (default: white in a dark theme, dark blue in a light theme) */
  stars_color?: string;
  /** Look of the bright stars: plain dots, soft glow (default) or a small four-pointed sparkle */
  stars_style?: "dot" | "glow" | "sparkle";
  /** Night sky at the top (default true): stars only in the upper part, the night lighter towards the bottom */
  sky_top?: boolean;
  /** Colour of the card name and the entity names (both modes). */
  text_color?: string;
  /** @deprecated older name of `text_color` */
  compact_text_color?: string;
  /** Animate switching between compact and full mode (default true). */
  compact_animation?: boolean;
  /** Remember a toggled compact state on this device (default true). */
  remember_compact?: boolean;
  /** Min/max labels of the y-axis: on hover (default), always or never. */
  y_axis?: "hover" | "always" | "none";
  /** Dashed lines at the hard jumps of the color scales. */
  show_thresholds?: boolean;
  /** Show min / average / max of the visible window below the values. */
  show_extrema?: boolean;
  /** Time labels below the graph: on hover (default), always or never. */
  x_axis?: "hover" | "always" | "none";
  /** Shaded band between the minimum and maximum of every point in time. */
  band?: boolean;
  /** Single peaks may rise into the header; the scale follows the bulk of the values */
  peak_overflow?: boolean;
  /** Share of the values (in %) the normal graph area covers with peak_overflow (default 95) */
  peak_percentile?: number;
  /** With peak_overflow: space in px kept free between the highest peak and the card's top edge (default 12) */
  peak_margin?: number;
  /** Font size of the values in px (default: like the sensor card). */
  font_size?: number;
  /** Tap a legend entry to hide/show its line (default true). */
  legend_toggle?: boolean;
  /** How the card signals an alert: pulsing glow (default), hard blinking or a steady glow. */
  alert_style?: "glow" | "blink" | "static";
  /** Alert color (default: the theme's error color). */
  alert_color?: string;
  statistics_threshold?: number;
  statistics_period?: "auto" | "5minute" | "hour" | "day";
  /** Card-wide limits (like `limits` of the sensor card). */
  limits?: { min?: number; max?: number };
  theme?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

/** One time series kept as parallel arrays (fast, low GC pressure). */
export interface SeriesData {
  t: number[]; // ms epoch
  v: number[]; // NaN = unavailable / gap
  /** optional real minimum / maximum per point (long-term statistics); default = v */
  lo?: number[];
  hi?: number[];
}
