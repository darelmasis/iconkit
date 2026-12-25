import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandSpockIconLight as HandSpockIconLightClassic, HandSpockIconRegular as HandSpockIconRegularClassic, HandSpockIconSolid as HandSpockIconSolidClassic, HandSpockIconThin as HandSpockIconThinClassic } from "../static/classic/h.js";
import { HandSpockIconDefault as HandSpockIconDefaultDuotone, HandSpockIconLight as HandSpockIconLightDuotone, HandSpockIconRegular as HandSpockIconRegularDuotone, HandSpockIconThin as HandSpockIconThinDuotone } from "../static/duotone/h.js";
import { HandSpockIconLight as HandSpockIconLightSharp, HandSpockIconRegular as HandSpockIconRegularSharp, HandSpockIconSolid as HandSpockIconSolidSharp, HandSpockIconThin as HandSpockIconThinSharp } from "../static/sharp/h.js";
import { HandSpockIconLight as HandSpockIconLightSharpDuotone, HandSpockIconRegular as HandSpockIconRegularSharpDuotone, HandSpockIconSolid as HandSpockIconSolidSharpDuotone, HandSpockIconThin as HandSpockIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandSpockIconLightClassic,
    "regular": HandSpockIconRegularClassic,
    "solid": HandSpockIconSolidClassic,
    "thin": HandSpockIconThinClassic,
  },
  "duotone": {
    "default": HandSpockIconDefaultDuotone,
    "light": HandSpockIconLightDuotone,
    "regular": HandSpockIconRegularDuotone,
    "thin": HandSpockIconThinDuotone,
  },
  "sharp": {
    "light": HandSpockIconLightSharp,
    "regular": HandSpockIconRegularSharp,
    "solid": HandSpockIconSolidSharp,
    "thin": HandSpockIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandSpockIconLightSharpDuotone,
    "regular": HandSpockIconRegularSharpDuotone,
    "solid": HandSpockIconSolidSharpDuotone,
    "thin": HandSpockIconThinSharpDuotone,
  },
};

export const HandSpockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
