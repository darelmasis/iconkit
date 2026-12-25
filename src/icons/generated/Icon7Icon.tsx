import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon7IconLight as Icon7IconLightClassic, Icon7IconRegular as Icon7IconRegularClassic, Icon7IconSolid as Icon7IconSolidClassic, Icon7IconThin as Icon7IconThinClassic } from "../static/classic/symbols.js";
import { Icon7IconLight as Icon7IconLightDuotone, Icon7IconRegular as Icon7IconRegularDuotone, Icon7IconThin as Icon7IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon7IconLight as Icon7IconLightSharp, Icon7IconRegular as Icon7IconRegularSharp, Icon7IconSolid as Icon7IconSolidSharp, Icon7IconThin as Icon7IconThinSharp } from "../static/sharp/symbols.js";
import { Icon7IconLight as Icon7IconLightSharpDuotone, Icon7IconRegular as Icon7IconRegularSharpDuotone, Icon7IconThin as Icon7IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon7IconLightClassic,
    "regular": Icon7IconRegularClassic,
    "solid": Icon7IconSolidClassic,
    "thin": Icon7IconThinClassic,
  },
  "duotone": {
    "light": Icon7IconLightDuotone,
    "regular": Icon7IconRegularDuotone,
    "thin": Icon7IconThinDuotone,
  },
  "sharp": {
    "light": Icon7IconLightSharp,
    "regular": Icon7IconRegularSharp,
    "solid": Icon7IconSolidSharp,
    "thin": Icon7IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon7IconLightSharpDuotone,
    "regular": Icon7IconRegularSharpDuotone,
    "thin": Icon7IconThinSharpDuotone,
  },
};

export const Icon7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
