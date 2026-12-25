import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnIconLight as UTurnIconLightClassic, UTurnIconRegular as UTurnIconRegularClassic, UTurnIconSolid as UTurnIconSolidClassic, UTurnIconThin as UTurnIconThinClassic } from "../static/classic/u.js";
import { UTurnIconDefault as UTurnIconDefaultDuotone, UTurnIconLight as UTurnIconLightDuotone, UTurnIconRegular as UTurnIconRegularDuotone, UTurnIconThin as UTurnIconThinDuotone } from "../static/duotone/u.js";
import { UTurnIconLight as UTurnIconLightSharp, UTurnIconRegular as UTurnIconRegularSharp, UTurnIconSolid as UTurnIconSolidSharp, UTurnIconThin as UTurnIconThinSharp } from "../static/sharp/u.js";
import { UTurnIconLight as UTurnIconLightSharpDuotone, UTurnIconRegular as UTurnIconRegularSharpDuotone, UTurnIconSolid as UTurnIconSolidSharpDuotone, UTurnIconThin as UTurnIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnIconLightClassic,
    "regular": UTurnIconRegularClassic,
    "solid": UTurnIconSolidClassic,
    "thin": UTurnIconThinClassic,
  },
  "duotone": {
    "default": UTurnIconDefaultDuotone,
    "light": UTurnIconLightDuotone,
    "regular": UTurnIconRegularDuotone,
    "thin": UTurnIconThinDuotone,
  },
  "sharp": {
    "light": UTurnIconLightSharp,
    "regular": UTurnIconRegularSharp,
    "solid": UTurnIconSolidSharp,
    "thin": UTurnIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnIconLightSharpDuotone,
    "regular": UTurnIconRegularSharpDuotone,
    "solid": UTurnIconSolidSharpDuotone,
    "thin": UTurnIconThinSharpDuotone,
  },
};

export const UTurnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
