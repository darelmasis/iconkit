import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon6IconLight as Icon6IconLightClassic, Icon6IconRegular as Icon6IconRegularClassic, Icon6IconSolid as Icon6IconSolidClassic, Icon6IconThin as Icon6IconThinClassic } from "../static/classic/symbols.js";
import { Icon6IconLight as Icon6IconLightDuotone, Icon6IconRegular as Icon6IconRegularDuotone, Icon6IconThin as Icon6IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon6IconLight as Icon6IconLightSharp, Icon6IconRegular as Icon6IconRegularSharp, Icon6IconSolid as Icon6IconSolidSharp, Icon6IconThin as Icon6IconThinSharp } from "../static/sharp/symbols.js";
import { Icon6IconLight as Icon6IconLightSharpDuotone, Icon6IconRegular as Icon6IconRegularSharpDuotone, Icon6IconThin as Icon6IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon6IconLightClassic,
    "regular": Icon6IconRegularClassic,
    "solid": Icon6IconSolidClassic,
    "thin": Icon6IconThinClassic,
  },
  "duotone": {
    "light": Icon6IconLightDuotone,
    "regular": Icon6IconRegularDuotone,
    "thin": Icon6IconThinDuotone,
  },
  "sharp": {
    "light": Icon6IconLightSharp,
    "regular": Icon6IconRegularSharp,
    "solid": Icon6IconSolidSharp,
    "thin": Icon6IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon6IconLightSharpDuotone,
    "regular": Icon6IconRegularSharpDuotone,
    "thin": Icon6IconThinSharpDuotone,
  },
};

export const Icon6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
