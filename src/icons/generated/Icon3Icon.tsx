import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon3IconLight as Icon3IconLightClassic, Icon3IconRegular as Icon3IconRegularClassic, Icon3IconSolid as Icon3IconSolidClassic, Icon3IconThin as Icon3IconThinClassic } from "../static/classic/symbols.js";
import { Icon3IconLight as Icon3IconLightDuotone, Icon3IconRegular as Icon3IconRegularDuotone, Icon3IconThin as Icon3IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon3IconLight as Icon3IconLightSharp, Icon3IconRegular as Icon3IconRegularSharp, Icon3IconSolid as Icon3IconSolidSharp, Icon3IconThin as Icon3IconThinSharp } from "../static/sharp/symbols.js";
import { Icon3IconLight as Icon3IconLightSharpDuotone, Icon3IconRegular as Icon3IconRegularSharpDuotone, Icon3IconThin as Icon3IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon3IconLightClassic,
    "regular": Icon3IconRegularClassic,
    "solid": Icon3IconSolidClassic,
    "thin": Icon3IconThinClassic,
  },
  "duotone": {
    "light": Icon3IconLightDuotone,
    "regular": Icon3IconRegularDuotone,
    "thin": Icon3IconThinDuotone,
  },
  "sharp": {
    "light": Icon3IconLightSharp,
    "regular": Icon3IconRegularSharp,
    "solid": Icon3IconSolidSharp,
    "thin": Icon3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon3IconLightSharpDuotone,
    "regular": Icon3IconRegularSharpDuotone,
    "thin": Icon3IconThinSharpDuotone,
  },
};

export const Icon3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
