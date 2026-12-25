import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeftLongIconLight as LeftLongIconLightClassic, LeftLongIconRegular as LeftLongIconRegularClassic, LeftLongIconSolid as LeftLongIconSolidClassic, LeftLongIconThin as LeftLongIconThinClassic } from "../static/classic/l.js";
import { LeftLongIconDefault as LeftLongIconDefaultDuotone, LeftLongIconLight as LeftLongIconLightDuotone, LeftLongIconRegular as LeftLongIconRegularDuotone, LeftLongIconThin as LeftLongIconThinDuotone } from "../static/duotone/l.js";
import { LeftLongIconLight as LeftLongIconLightSharp, LeftLongIconRegular as LeftLongIconRegularSharp, LeftLongIconSolid as LeftLongIconSolidSharp, LeftLongIconThin as LeftLongIconThinSharp } from "../static/sharp/l.js";
import { LeftLongIconLight as LeftLongIconLightSharpDuotone, LeftLongIconRegular as LeftLongIconRegularSharpDuotone, LeftLongIconSolid as LeftLongIconSolidSharpDuotone, LeftLongIconThin as LeftLongIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeftLongIconLightClassic,
    "regular": LeftLongIconRegularClassic,
    "solid": LeftLongIconSolidClassic,
    "thin": LeftLongIconThinClassic,
  },
  "duotone": {
    "default": LeftLongIconDefaultDuotone,
    "light": LeftLongIconLightDuotone,
    "regular": LeftLongIconRegularDuotone,
    "thin": LeftLongIconThinDuotone,
  },
  "sharp": {
    "light": LeftLongIconLightSharp,
    "regular": LeftLongIconRegularSharp,
    "solid": LeftLongIconSolidSharp,
    "thin": LeftLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeftLongIconLightSharpDuotone,
    "regular": LeftLongIconRegularSharpDuotone,
    "solid": LeftLongIconSolidSharpDuotone,
    "thin": LeftLongIconThinSharpDuotone,
  },
};

export const LeftLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
