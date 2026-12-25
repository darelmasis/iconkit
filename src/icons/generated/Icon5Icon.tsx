import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon5IconLight as Icon5IconLightClassic, Icon5IconRegular as Icon5IconRegularClassic, Icon5IconSolid as Icon5IconSolidClassic, Icon5IconThin as Icon5IconThinClassic } from "../static/classic/symbols.js";
import { Icon5IconLight as Icon5IconLightDuotone, Icon5IconRegular as Icon5IconRegularDuotone, Icon5IconThin as Icon5IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon5IconLight as Icon5IconLightSharp, Icon5IconRegular as Icon5IconRegularSharp, Icon5IconSolid as Icon5IconSolidSharp, Icon5IconThin as Icon5IconThinSharp } from "../static/sharp/symbols.js";
import { Icon5IconLight as Icon5IconLightSharpDuotone, Icon5IconRegular as Icon5IconRegularSharpDuotone, Icon5IconThin as Icon5IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon5IconLightClassic,
    "regular": Icon5IconRegularClassic,
    "solid": Icon5IconSolidClassic,
    "thin": Icon5IconThinClassic,
  },
  "duotone": {
    "light": Icon5IconLightDuotone,
    "regular": Icon5IconRegularDuotone,
    "thin": Icon5IconThinDuotone,
  },
  "sharp": {
    "light": Icon5IconLightSharp,
    "regular": Icon5IconRegularSharp,
    "solid": Icon5IconSolidSharp,
    "thin": Icon5IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon5IconLightSharpDuotone,
    "regular": Icon5IconRegularSharpDuotone,
    "thin": Icon5IconThinSharpDuotone,
  },
};

export const Icon5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
