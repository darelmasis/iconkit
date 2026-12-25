import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NotEqualIconLight as NotEqualIconLightClassic, NotEqualIconRegular as NotEqualIconRegularClassic, NotEqualIconSolid as NotEqualIconSolidClassic, NotEqualIconThin as NotEqualIconThinClassic } from "../static/classic/n.js";
import { NotEqualIconDefault as NotEqualIconDefaultDuotone, NotEqualIconLight as NotEqualIconLightDuotone, NotEqualIconRegular as NotEqualIconRegularDuotone, NotEqualIconThin as NotEqualIconThinDuotone } from "../static/duotone/n.js";
import { NotEqualIconLight as NotEqualIconLightSharp, NotEqualIconRegular as NotEqualIconRegularSharp, NotEqualIconSolid as NotEqualIconSolidSharp, NotEqualIconThin as NotEqualIconThinSharp } from "../static/sharp/n.js";
import { NotEqualIconLight as NotEqualIconLightSharpDuotone, NotEqualIconRegular as NotEqualIconRegularSharpDuotone, NotEqualIconSolid as NotEqualIconSolidSharpDuotone, NotEqualIconThin as NotEqualIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NotEqualIconLightClassic,
    "regular": NotEqualIconRegularClassic,
    "solid": NotEqualIconSolidClassic,
    "thin": NotEqualIconThinClassic,
  },
  "duotone": {
    "default": NotEqualIconDefaultDuotone,
    "light": NotEqualIconLightDuotone,
    "regular": NotEqualIconRegularDuotone,
    "thin": NotEqualIconThinDuotone,
  },
  "sharp": {
    "light": NotEqualIconLightSharp,
    "regular": NotEqualIconRegularSharp,
    "solid": NotEqualIconSolidSharp,
    "thin": NotEqualIconThinSharp,
  },
  "sharp-duotone": {
    "light": NotEqualIconLightSharpDuotone,
    "regular": NotEqualIconRegularSharpDuotone,
    "solid": NotEqualIconSolidSharpDuotone,
    "thin": NotEqualIconThinSharpDuotone,
  },
};

export const NotEqualIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
