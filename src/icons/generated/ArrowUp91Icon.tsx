import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUp91IconLight as ArrowUp91IconLightClassic, ArrowUp91IconRegular as ArrowUp91IconRegularClassic, ArrowUp91IconSolid as ArrowUp91IconSolidClassic, ArrowUp91IconThin as ArrowUp91IconThinClassic } from "../static/classic/a.js";
import { ArrowUp91IconDefault as ArrowUp91IconDefaultDuotone, ArrowUp91IconLight as ArrowUp91IconLightDuotone, ArrowUp91IconRegular as ArrowUp91IconRegularDuotone, ArrowUp91IconThin as ArrowUp91IconThinDuotone } from "../static/duotone/a.js";
import { ArrowUp91IconLight as ArrowUp91IconLightSharp, ArrowUp91IconRegular as ArrowUp91IconRegularSharp, ArrowUp91IconSolid as ArrowUp91IconSolidSharp, ArrowUp91IconThin as ArrowUp91IconThinSharp } from "../static/sharp/a.js";
import { ArrowUp91IconLight as ArrowUp91IconLightSharpDuotone, ArrowUp91IconRegular as ArrowUp91IconRegularSharpDuotone, ArrowUp91IconSolid as ArrowUp91IconSolidSharpDuotone, ArrowUp91IconThin as ArrowUp91IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUp91IconLightClassic,
    "regular": ArrowUp91IconRegularClassic,
    "solid": ArrowUp91IconSolidClassic,
    "thin": ArrowUp91IconThinClassic,
  },
  "duotone": {
    "default": ArrowUp91IconDefaultDuotone,
    "light": ArrowUp91IconLightDuotone,
    "regular": ArrowUp91IconRegularDuotone,
    "thin": ArrowUp91IconThinDuotone,
  },
  "sharp": {
    "light": ArrowUp91IconLightSharp,
    "regular": ArrowUp91IconRegularSharp,
    "solid": ArrowUp91IconSolidSharp,
    "thin": ArrowUp91IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUp91IconLightSharpDuotone,
    "regular": ArrowUp91IconRegularSharpDuotone,
    "solid": ArrowUp91IconSolidSharpDuotone,
    "thin": ArrowUp91IconThinSharpDuotone,
  },
};

export const ArrowUp91Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
