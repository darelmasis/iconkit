import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandLoveIconLight as HandLoveIconLightClassic, HandLoveIconRegular as HandLoveIconRegularClassic, HandLoveIconSolid as HandLoveIconSolidClassic, HandLoveIconThin as HandLoveIconThinClassic } from "../static/classic/h.js";
import { HandLoveIconDefault as HandLoveIconDefaultDuotone, HandLoveIconLight as HandLoveIconLightDuotone, HandLoveIconRegular as HandLoveIconRegularDuotone, HandLoveIconThin as HandLoveIconThinDuotone } from "../static/duotone/h.js";
import { HandLoveIconLight as HandLoveIconLightSharp, HandLoveIconRegular as HandLoveIconRegularSharp, HandLoveIconSolid as HandLoveIconSolidSharp, HandLoveIconThin as HandLoveIconThinSharp } from "../static/sharp/h.js";
import { HandLoveIconLight as HandLoveIconLightSharpDuotone, HandLoveIconRegular as HandLoveIconRegularSharpDuotone, HandLoveIconSolid as HandLoveIconSolidSharpDuotone, HandLoveIconThin as HandLoveIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandLoveIconLightClassic,
    "regular": HandLoveIconRegularClassic,
    "solid": HandLoveIconSolidClassic,
    "thin": HandLoveIconThinClassic,
  },
  "duotone": {
    "default": HandLoveIconDefaultDuotone,
    "light": HandLoveIconLightDuotone,
    "regular": HandLoveIconRegularDuotone,
    "thin": HandLoveIconThinDuotone,
  },
  "sharp": {
    "light": HandLoveIconLightSharp,
    "regular": HandLoveIconRegularSharp,
    "solid": HandLoveIconSolidSharp,
    "thin": HandLoveIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandLoveIconLightSharpDuotone,
    "regular": HandLoveIconRegularSharpDuotone,
    "solid": HandLoveIconSolidSharpDuotone,
    "thin": HandLoveIconThinSharpDuotone,
  },
};

export const HandLoveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
