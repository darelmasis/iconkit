import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDown91IconLight as ArrowDown91IconLightClassic, ArrowDown91IconRegular as ArrowDown91IconRegularClassic, ArrowDown91IconSolid as ArrowDown91IconSolidClassic, ArrowDown91IconThin as ArrowDown91IconThinClassic } from "../static/classic/a.js";
import { ArrowDown91IconDefault as ArrowDown91IconDefaultDuotone, ArrowDown91IconLight as ArrowDown91IconLightDuotone, ArrowDown91IconRegular as ArrowDown91IconRegularDuotone, ArrowDown91IconThin as ArrowDown91IconThinDuotone } from "../static/duotone/a.js";
import { ArrowDown91IconLight as ArrowDown91IconLightSharp, ArrowDown91IconRegular as ArrowDown91IconRegularSharp, ArrowDown91IconSolid as ArrowDown91IconSolidSharp, ArrowDown91IconThin as ArrowDown91IconThinSharp } from "../static/sharp/a.js";
import { ArrowDown91IconLight as ArrowDown91IconLightSharpDuotone, ArrowDown91IconRegular as ArrowDown91IconRegularSharpDuotone, ArrowDown91IconSolid as ArrowDown91IconSolidSharpDuotone, ArrowDown91IconThin as ArrowDown91IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDown91IconLightClassic,
    "regular": ArrowDown91IconRegularClassic,
    "solid": ArrowDown91IconSolidClassic,
    "thin": ArrowDown91IconThinClassic,
  },
  "duotone": {
    "default": ArrowDown91IconDefaultDuotone,
    "light": ArrowDown91IconLightDuotone,
    "regular": ArrowDown91IconRegularDuotone,
    "thin": ArrowDown91IconThinDuotone,
  },
  "sharp": {
    "light": ArrowDown91IconLightSharp,
    "regular": ArrowDown91IconRegularSharp,
    "solid": ArrowDown91IconSolidSharp,
    "thin": ArrowDown91IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDown91IconLightSharpDuotone,
    "regular": ArrowDown91IconRegularSharpDuotone,
    "solid": ArrowDown91IconSolidSharpDuotone,
    "thin": ArrowDown91IconThinSharpDuotone,
  },
};

export const ArrowDown91Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
