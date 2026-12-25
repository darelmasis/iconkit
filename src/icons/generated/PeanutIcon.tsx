import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeanutIconLight as PeanutIconLightClassic, PeanutIconRegular as PeanutIconRegularClassic, PeanutIconSolid as PeanutIconSolidClassic, PeanutIconThin as PeanutIconThinClassic } from "../static/classic/p.js";
import { PeanutIconDefault as PeanutIconDefaultDuotone, PeanutIconLight as PeanutIconLightDuotone, PeanutIconRegular as PeanutIconRegularDuotone, PeanutIconThin as PeanutIconThinDuotone } from "../static/duotone/p.js";
import { PeanutIconLight as PeanutIconLightSharp, PeanutIconRegular as PeanutIconRegularSharp, PeanutIconSolid as PeanutIconSolidSharp, PeanutIconThin as PeanutIconThinSharp } from "../static/sharp/p.js";
import { PeanutIconLight as PeanutIconLightSharpDuotone, PeanutIconRegular as PeanutIconRegularSharpDuotone, PeanutIconSolid as PeanutIconSolidSharpDuotone, PeanutIconThin as PeanutIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeanutIconLightClassic,
    "regular": PeanutIconRegularClassic,
    "solid": PeanutIconSolidClassic,
    "thin": PeanutIconThinClassic,
  },
  "duotone": {
    "default": PeanutIconDefaultDuotone,
    "light": PeanutIconLightDuotone,
    "regular": PeanutIconRegularDuotone,
    "thin": PeanutIconThinDuotone,
  },
  "sharp": {
    "light": PeanutIconLightSharp,
    "regular": PeanutIconRegularSharp,
    "solid": PeanutIconSolidSharp,
    "thin": PeanutIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeanutIconLightSharpDuotone,
    "regular": PeanutIconRegularSharpDuotone,
    "solid": PeanutIconSolidSharpDuotone,
    "thin": PeanutIconThinSharpDuotone,
  },
};

export const PeanutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
