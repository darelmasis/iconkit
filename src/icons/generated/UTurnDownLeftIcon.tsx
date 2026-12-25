import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnDownLeftIconLight as UTurnDownLeftIconLightClassic, UTurnDownLeftIconRegular as UTurnDownLeftIconRegularClassic, UTurnDownLeftIconSolid as UTurnDownLeftIconSolidClassic, UTurnDownLeftIconThin as UTurnDownLeftIconThinClassic } from "../static/classic/u.js";
import { UTurnDownLeftIconDefault as UTurnDownLeftIconDefaultDuotone, UTurnDownLeftIconLight as UTurnDownLeftIconLightDuotone, UTurnDownLeftIconRegular as UTurnDownLeftIconRegularDuotone, UTurnDownLeftIconThin as UTurnDownLeftIconThinDuotone } from "../static/duotone/u.js";
import { UTurnDownLeftIconLight as UTurnDownLeftIconLightSharp, UTurnDownLeftIconRegular as UTurnDownLeftIconRegularSharp, UTurnDownLeftIconSolid as UTurnDownLeftIconSolidSharp, UTurnDownLeftIconThin as UTurnDownLeftIconThinSharp } from "../static/sharp/u.js";
import { UTurnDownLeftIconLight as UTurnDownLeftIconLightSharpDuotone, UTurnDownLeftIconRegular as UTurnDownLeftIconRegularSharpDuotone, UTurnDownLeftIconSolid as UTurnDownLeftIconSolidSharpDuotone, UTurnDownLeftIconThin as UTurnDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnDownLeftIconLightClassic,
    "regular": UTurnDownLeftIconRegularClassic,
    "solid": UTurnDownLeftIconSolidClassic,
    "thin": UTurnDownLeftIconThinClassic,
  },
  "duotone": {
    "default": UTurnDownLeftIconDefaultDuotone,
    "light": UTurnDownLeftIconLightDuotone,
    "regular": UTurnDownLeftIconRegularDuotone,
    "thin": UTurnDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": UTurnDownLeftIconLightSharp,
    "regular": UTurnDownLeftIconRegularSharp,
    "solid": UTurnDownLeftIconSolidSharp,
    "thin": UTurnDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnDownLeftIconLightSharpDuotone,
    "regular": UTurnDownLeftIconRegularSharpDuotone,
    "solid": UTurnDownLeftIconSolidSharpDuotone,
    "thin": UTurnDownLeftIconThinSharpDuotone,
  },
};

export const UTurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
