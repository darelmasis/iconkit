import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon9IconLight as Icon9IconLightClassic, Icon9IconRegular as Icon9IconRegularClassic, Icon9IconSolid as Icon9IconSolidClassic, Icon9IconThin as Icon9IconThinClassic } from "../static/classic/symbols.js";
import { Icon9IconLight as Icon9IconLightDuotone, Icon9IconRegular as Icon9IconRegularDuotone, Icon9IconThin as Icon9IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon9IconLight as Icon9IconLightSharp, Icon9IconRegular as Icon9IconRegularSharp, Icon9IconSolid as Icon9IconSolidSharp, Icon9IconThin as Icon9IconThinSharp } from "../static/sharp/symbols.js";
import { Icon9IconLight as Icon9IconLightSharpDuotone, Icon9IconRegular as Icon9IconRegularSharpDuotone, Icon9IconThin as Icon9IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon9IconLightClassic,
    "regular": Icon9IconRegularClassic,
    "solid": Icon9IconSolidClassic,
    "thin": Icon9IconThinClassic,
  },
  "duotone": {
    "light": Icon9IconLightDuotone,
    "regular": Icon9IconRegularDuotone,
    "thin": Icon9IconThinDuotone,
  },
  "sharp": {
    "light": Icon9IconLightSharp,
    "regular": Icon9IconRegularSharp,
    "solid": Icon9IconSolidSharp,
    "thin": Icon9IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon9IconLightSharpDuotone,
    "regular": Icon9IconRegularSharpDuotone,
    "thin": Icon9IconThinSharpDuotone,
  },
};

export const Icon9Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
