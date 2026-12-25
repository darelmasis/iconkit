import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarTriangleExclamationIconLight as EarTriangleExclamationIconLightClassic, EarTriangleExclamationIconRegular as EarTriangleExclamationIconRegularClassic, EarTriangleExclamationIconSolid as EarTriangleExclamationIconSolidClassic, EarTriangleExclamationIconThin as EarTriangleExclamationIconThinClassic } from "../static/classic/e.js";
import { EarTriangleExclamationIconDefault as EarTriangleExclamationIconDefaultDuotone, EarTriangleExclamationIconLight as EarTriangleExclamationIconLightDuotone, EarTriangleExclamationIconRegular as EarTriangleExclamationIconRegularDuotone, EarTriangleExclamationIconThin as EarTriangleExclamationIconThinDuotone } from "../static/duotone/e.js";
import { EarTriangleExclamationIconLight as EarTriangleExclamationIconLightSharp, EarTriangleExclamationIconRegular as EarTriangleExclamationIconRegularSharp, EarTriangleExclamationIconSolid as EarTriangleExclamationIconSolidSharp, EarTriangleExclamationIconThin as EarTriangleExclamationIconThinSharp } from "../static/sharp/e.js";
import { EarTriangleExclamationIconLight as EarTriangleExclamationIconLightSharpDuotone, EarTriangleExclamationIconRegular as EarTriangleExclamationIconRegularSharpDuotone, EarTriangleExclamationIconSolid as EarTriangleExclamationIconSolidSharpDuotone, EarTriangleExclamationIconThin as EarTriangleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarTriangleExclamationIconLightClassic,
    "regular": EarTriangleExclamationIconRegularClassic,
    "solid": EarTriangleExclamationIconSolidClassic,
    "thin": EarTriangleExclamationIconThinClassic,
  },
  "duotone": {
    "default": EarTriangleExclamationIconDefaultDuotone,
    "light": EarTriangleExclamationIconLightDuotone,
    "regular": EarTriangleExclamationIconRegularDuotone,
    "thin": EarTriangleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": EarTriangleExclamationIconLightSharp,
    "regular": EarTriangleExclamationIconRegularSharp,
    "solid": EarTriangleExclamationIconSolidSharp,
    "thin": EarTriangleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarTriangleExclamationIconLightSharpDuotone,
    "regular": EarTriangleExclamationIconRegularSharpDuotone,
    "solid": EarTriangleExclamationIconSolidSharpDuotone,
    "thin": EarTriangleExclamationIconThinSharpDuotone,
  },
};

export const EarTriangleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
