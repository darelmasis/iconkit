import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SinkIconLight as SinkIconLightClassic, SinkIconRegular as SinkIconRegularClassic, SinkIconSolid as SinkIconSolidClassic, SinkIconThin as SinkIconThinClassic } from "../static/classic/s.js";
import { SinkIconDefault as SinkIconDefaultDuotone, SinkIconLight as SinkIconLightDuotone, SinkIconRegular as SinkIconRegularDuotone, SinkIconThin as SinkIconThinDuotone } from "../static/duotone/s.js";
import { SinkIconLight as SinkIconLightSharp, SinkIconRegular as SinkIconRegularSharp, SinkIconSolid as SinkIconSolidSharp, SinkIconThin as SinkIconThinSharp } from "../static/sharp/s.js";
import { SinkIconLight as SinkIconLightSharpDuotone, SinkIconRegular as SinkIconRegularSharpDuotone, SinkIconSolid as SinkIconSolidSharpDuotone, SinkIconThin as SinkIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SinkIconLightClassic,
    "regular": SinkIconRegularClassic,
    "solid": SinkIconSolidClassic,
    "thin": SinkIconThinClassic,
  },
  "duotone": {
    "default": SinkIconDefaultDuotone,
    "light": SinkIconLightDuotone,
    "regular": SinkIconRegularDuotone,
    "thin": SinkIconThinDuotone,
  },
  "sharp": {
    "light": SinkIconLightSharp,
    "regular": SinkIconRegularSharp,
    "solid": SinkIconSolidSharp,
    "thin": SinkIconThinSharp,
  },
  "sharp-duotone": {
    "light": SinkIconLightSharpDuotone,
    "regular": SinkIconRegularSharpDuotone,
    "solid": SinkIconSolidSharpDuotone,
    "thin": SinkIconThinSharpDuotone,
  },
};

export const SinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
