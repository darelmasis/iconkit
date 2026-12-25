import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon1IconLight as Icon1IconLightClassic, Icon1IconRegular as Icon1IconRegularClassic, Icon1IconSolid as Icon1IconSolidClassic, Icon1IconThin as Icon1IconThinClassic } from "../static/classic/symbols.js";
import { Icon1IconLight as Icon1IconLightDuotone, Icon1IconRegular as Icon1IconRegularDuotone, Icon1IconThin as Icon1IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon1IconLight as Icon1IconLightSharp, Icon1IconRegular as Icon1IconRegularSharp, Icon1IconSolid as Icon1IconSolidSharp, Icon1IconThin as Icon1IconThinSharp } from "../static/sharp/symbols.js";
import { Icon1IconLight as Icon1IconLightSharpDuotone, Icon1IconRegular as Icon1IconRegularSharpDuotone, Icon1IconThin as Icon1IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon1IconLightClassic,
    "regular": Icon1IconRegularClassic,
    "solid": Icon1IconSolidClassic,
    "thin": Icon1IconThinClassic,
  },
  "duotone": {
    "light": Icon1IconLightDuotone,
    "regular": Icon1IconRegularDuotone,
    "thin": Icon1IconThinDuotone,
  },
  "sharp": {
    "light": Icon1IconLightSharp,
    "regular": Icon1IconRegularSharp,
    "solid": Icon1IconSolidSharp,
    "thin": Icon1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon1IconLightSharpDuotone,
    "regular": Icon1IconRegularSharpDuotone,
    "thin": Icon1IconThinSharpDuotone,
  },
};

export const Icon1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
