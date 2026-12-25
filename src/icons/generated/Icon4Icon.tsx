import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon4IconLight as Icon4IconLightClassic, Icon4IconRegular as Icon4IconRegularClassic, Icon4IconSolid as Icon4IconSolidClassic, Icon4IconThin as Icon4IconThinClassic } from "../static/classic/symbols.js";
import { Icon4IconLight as Icon4IconLightDuotone, Icon4IconRegular as Icon4IconRegularDuotone, Icon4IconThin as Icon4IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon4IconLight as Icon4IconLightSharp, Icon4IconRegular as Icon4IconRegularSharp, Icon4IconSolid as Icon4IconSolidSharp, Icon4IconThin as Icon4IconThinSharp } from "../static/sharp/symbols.js";
import { Icon4IconLight as Icon4IconLightSharpDuotone, Icon4IconRegular as Icon4IconRegularSharpDuotone, Icon4IconThin as Icon4IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon4IconLightClassic,
    "regular": Icon4IconRegularClassic,
    "solid": Icon4IconSolidClassic,
    "thin": Icon4IconThinClassic,
  },
  "duotone": {
    "light": Icon4IconLightDuotone,
    "regular": Icon4IconRegularDuotone,
    "thin": Icon4IconThinDuotone,
  },
  "sharp": {
    "light": Icon4IconLightSharp,
    "regular": Icon4IconRegularSharp,
    "solid": Icon4IconSolidSharp,
    "thin": Icon4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon4IconLightSharpDuotone,
    "regular": Icon4IconRegularSharpDuotone,
    "thin": Icon4IconThinSharpDuotone,
  },
};

export const Icon4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
