import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon0IconLight as Icon0IconLightClassic, Icon0IconRegular as Icon0IconRegularClassic, Icon0IconSolid as Icon0IconSolidClassic, Icon0IconThin as Icon0IconThinClassic } from "../static/classic/symbols.js";
import { Icon0IconLight as Icon0IconLightDuotone, Icon0IconRegular as Icon0IconRegularDuotone, Icon0IconThin as Icon0IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon0IconLight as Icon0IconLightSharp, Icon0IconRegular as Icon0IconRegularSharp, Icon0IconSolid as Icon0IconSolidSharp, Icon0IconThin as Icon0IconThinSharp } from "../static/sharp/symbols.js";
import { Icon0IconLight as Icon0IconLightSharpDuotone, Icon0IconRegular as Icon0IconRegularSharpDuotone, Icon0IconThin as Icon0IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon0IconLightClassic,
    "regular": Icon0IconRegularClassic,
    "solid": Icon0IconSolidClassic,
    "thin": Icon0IconThinClassic,
  },
  "duotone": {
    "light": Icon0IconLightDuotone,
    "regular": Icon0IconRegularDuotone,
    "thin": Icon0IconThinDuotone,
  },
  "sharp": {
    "light": Icon0IconLightSharp,
    "regular": Icon0IconRegularSharp,
    "solid": Icon0IconSolidSharp,
    "thin": Icon0IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon0IconLightSharpDuotone,
    "regular": Icon0IconRegularSharpDuotone,
    "thin": Icon0IconThinSharpDuotone,
  },
};

export const Icon0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
