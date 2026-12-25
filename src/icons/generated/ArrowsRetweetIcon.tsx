import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsRetweetIconLight as ArrowsRetweetIconLightClassic, ArrowsRetweetIconRegular as ArrowsRetweetIconRegularClassic, ArrowsRetweetIconSolid as ArrowsRetweetIconSolidClassic, ArrowsRetweetIconThin as ArrowsRetweetIconThinClassic } from "../static/classic/a.js";
import { ArrowsRetweetIconDefault as ArrowsRetweetIconDefaultDuotone, ArrowsRetweetIconLight as ArrowsRetweetIconLightDuotone, ArrowsRetweetIconRegular as ArrowsRetweetIconRegularDuotone, ArrowsRetweetIconThin as ArrowsRetweetIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsRetweetIconLight as ArrowsRetweetIconLightSharp, ArrowsRetweetIconRegular as ArrowsRetweetIconRegularSharp, ArrowsRetweetIconSolid as ArrowsRetweetIconSolidSharp, ArrowsRetweetIconThin as ArrowsRetweetIconThinSharp } from "../static/sharp/a.js";
import { ArrowsRetweetIconLight as ArrowsRetweetIconLightSharpDuotone, ArrowsRetweetIconRegular as ArrowsRetweetIconRegularSharpDuotone, ArrowsRetweetIconSolid as ArrowsRetweetIconSolidSharpDuotone, ArrowsRetweetIconThin as ArrowsRetweetIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsRetweetIconLightClassic,
    "regular": ArrowsRetweetIconRegularClassic,
    "solid": ArrowsRetweetIconSolidClassic,
    "thin": ArrowsRetweetIconThinClassic,
  },
  "duotone": {
    "default": ArrowsRetweetIconDefaultDuotone,
    "light": ArrowsRetweetIconLightDuotone,
    "regular": ArrowsRetweetIconRegularDuotone,
    "thin": ArrowsRetweetIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsRetweetIconLightSharp,
    "regular": ArrowsRetweetIconRegularSharp,
    "solid": ArrowsRetweetIconSolidSharp,
    "thin": ArrowsRetweetIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsRetweetIconLightSharpDuotone,
    "regular": ArrowsRetweetIconRegularSharpDuotone,
    "solid": ArrowsRetweetIconSolidSharpDuotone,
    "thin": ArrowsRetweetIconThinSharpDuotone,
  },
};

export const ArrowsRetweetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
