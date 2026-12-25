import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon00IconLight as Icon00IconLightClassic, Icon00IconRegular as Icon00IconRegularClassic, Icon00IconSolid as Icon00IconSolidClassic, Icon00IconThin as Icon00IconThinClassic } from "../static/classic/symbols.js";
import { Icon00IconDefault as Icon00IconDefaultDuotone, Icon00IconLight as Icon00IconLightDuotone, Icon00IconRegular as Icon00IconRegularDuotone, Icon00IconThin as Icon00IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon00IconLight as Icon00IconLightSharp, Icon00IconRegular as Icon00IconRegularSharp, Icon00IconSolid as Icon00IconSolidSharp, Icon00IconThin as Icon00IconThinSharp } from "../static/sharp/symbols.js";
import { Icon00IconLight as Icon00IconLightSharpDuotone, Icon00IconRegular as Icon00IconRegularSharpDuotone, Icon00IconSolid as Icon00IconSolidSharpDuotone, Icon00IconThin as Icon00IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon00IconLightClassic,
    "regular": Icon00IconRegularClassic,
    "solid": Icon00IconSolidClassic,
    "thin": Icon00IconThinClassic,
  },
  "duotone": {
    "default": Icon00IconDefaultDuotone,
    "light": Icon00IconLightDuotone,
    "regular": Icon00IconRegularDuotone,
    "thin": Icon00IconThinDuotone,
  },
  "sharp": {
    "light": Icon00IconLightSharp,
    "regular": Icon00IconRegularSharp,
    "solid": Icon00IconSolidSharp,
    "thin": Icon00IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon00IconLightSharpDuotone,
    "regular": Icon00IconRegularSharpDuotone,
    "solid": Icon00IconSolidSharpDuotone,
    "thin": Icon00IconThinSharpDuotone,
  },
};

export const Icon00Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
