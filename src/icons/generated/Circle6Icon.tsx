import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle6IconLight as Circle6IconLightClassic, Circle6IconRegular as Circle6IconRegularClassic, Circle6IconSolid as Circle6IconSolidClassic, Circle6IconThin as Circle6IconThinClassic } from "../static/classic/c.js";
import { Circle6IconDefault as Circle6IconDefaultDuotone, Circle6IconLight as Circle6IconLightDuotone, Circle6IconRegular as Circle6IconRegularDuotone, Circle6IconThin as Circle6IconThinDuotone } from "../static/duotone/c.js";
import { Circle6IconLight as Circle6IconLightSharp, Circle6IconRegular as Circle6IconRegularSharp, Circle6IconSolid as Circle6IconSolidSharp, Circle6IconThin as Circle6IconThinSharp } from "../static/sharp/c.js";
import { Circle6IconLight as Circle6IconLightSharpDuotone, Circle6IconRegular as Circle6IconRegularSharpDuotone, Circle6IconSolid as Circle6IconSolidSharpDuotone, Circle6IconThin as Circle6IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle6IconLightClassic,
    "regular": Circle6IconRegularClassic,
    "solid": Circle6IconSolidClassic,
    "thin": Circle6IconThinClassic,
  },
  "duotone": {
    "default": Circle6IconDefaultDuotone,
    "light": Circle6IconLightDuotone,
    "regular": Circle6IconRegularDuotone,
    "thin": Circle6IconThinDuotone,
  },
  "sharp": {
    "light": Circle6IconLightSharp,
    "regular": Circle6IconRegularSharp,
    "solid": Circle6IconSolidSharp,
    "thin": Circle6IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle6IconLightSharpDuotone,
    "regular": Circle6IconRegularSharpDuotone,
    "solid": Circle6IconSolidSharpDuotone,
    "thin": Circle6IconThinSharpDuotone,
  },
};

export const Circle6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
