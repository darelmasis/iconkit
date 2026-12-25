import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Temperature0IconLight as Temperature0IconLightClassic, Temperature0IconRegular as Temperature0IconRegularClassic, Temperature0IconSolid as Temperature0IconSolidClassic, Temperature0IconThin as Temperature0IconThinClassic } from "../static/classic/t.js";
import { Temperature0IconDefault as Temperature0IconDefaultDuotone, Temperature0IconLight as Temperature0IconLightDuotone, Temperature0IconRegular as Temperature0IconRegularDuotone, Temperature0IconThin as Temperature0IconThinDuotone } from "../static/duotone/t.js";
import { Temperature0IconLight as Temperature0IconLightSharp, Temperature0IconRegular as Temperature0IconRegularSharp, Temperature0IconSolid as Temperature0IconSolidSharp, Temperature0IconThin as Temperature0IconThinSharp } from "../static/sharp/t.js";
import { Temperature0IconLight as Temperature0IconLightSharpDuotone, Temperature0IconRegular as Temperature0IconRegularSharpDuotone, Temperature0IconSolid as Temperature0IconSolidSharpDuotone, Temperature0IconThin as Temperature0IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Temperature0IconLightClassic,
    "regular": Temperature0IconRegularClassic,
    "solid": Temperature0IconSolidClassic,
    "thin": Temperature0IconThinClassic,
  },
  "duotone": {
    "default": Temperature0IconDefaultDuotone,
    "light": Temperature0IconLightDuotone,
    "regular": Temperature0IconRegularDuotone,
    "thin": Temperature0IconThinDuotone,
  },
  "sharp": {
    "light": Temperature0IconLightSharp,
    "regular": Temperature0IconRegularSharp,
    "solid": Temperature0IconSolidSharp,
    "thin": Temperature0IconThinSharp,
  },
  "sharp-duotone": {
    "light": Temperature0IconLightSharpDuotone,
    "regular": Temperature0IconRegularSharpDuotone,
    "solid": Temperature0IconSolidSharpDuotone,
    "thin": Temperature0IconThinSharpDuotone,
  },
};

export const Temperature0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
