import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ManholeIconLight as ManholeIconLightClassic, ManholeIconRegular as ManholeIconRegularClassic, ManholeIconSolid as ManholeIconSolidClassic, ManholeIconThin as ManholeIconThinClassic } from "../static/classic/m.js";
import { ManholeIconDefault as ManholeIconDefaultDuotone, ManholeIconLight as ManholeIconLightDuotone, ManholeIconRegular as ManholeIconRegularDuotone, ManholeIconThin as ManholeIconThinDuotone } from "../static/duotone/m.js";
import { ManholeIconLight as ManholeIconLightSharp, ManholeIconRegular as ManholeIconRegularSharp, ManholeIconSolid as ManholeIconSolidSharp, ManholeIconThin as ManholeIconThinSharp } from "../static/sharp/m.js";
import { ManholeIconLight as ManholeIconLightSharpDuotone, ManholeIconRegular as ManholeIconRegularSharpDuotone, ManholeIconSolid as ManholeIconSolidSharpDuotone, ManholeIconThin as ManholeIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ManholeIconLightClassic,
    "regular": ManholeIconRegularClassic,
    "solid": ManholeIconSolidClassic,
    "thin": ManholeIconThinClassic,
  },
  "duotone": {
    "default": ManholeIconDefaultDuotone,
    "light": ManholeIconLightDuotone,
    "regular": ManholeIconRegularDuotone,
    "thin": ManholeIconThinDuotone,
  },
  "sharp": {
    "light": ManholeIconLightSharp,
    "regular": ManholeIconRegularSharp,
    "solid": ManholeIconSolidSharp,
    "thin": ManholeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ManholeIconLightSharpDuotone,
    "regular": ManholeIconRegularSharpDuotone,
    "solid": ManholeIconSolidSharpDuotone,
    "thin": ManholeIconThinSharpDuotone,
  },
};

export const ManholeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
