import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnDownRightIconLight as UTurnDownRightIconLightClassic, UTurnDownRightIconRegular as UTurnDownRightIconRegularClassic, UTurnDownRightIconSolid as UTurnDownRightIconSolidClassic, UTurnDownRightIconThin as UTurnDownRightIconThinClassic } from "../static/classic/u.js";
import { UTurnDownRightIconDefault as UTurnDownRightIconDefaultDuotone, UTurnDownRightIconLight as UTurnDownRightIconLightDuotone, UTurnDownRightIconRegular as UTurnDownRightIconRegularDuotone, UTurnDownRightIconThin as UTurnDownRightIconThinDuotone } from "../static/duotone/u.js";
import { UTurnDownRightIconLight as UTurnDownRightIconLightSharp, UTurnDownRightIconRegular as UTurnDownRightIconRegularSharp, UTurnDownRightIconSolid as UTurnDownRightIconSolidSharp, UTurnDownRightIconThin as UTurnDownRightIconThinSharp } from "../static/sharp/u.js";
import { UTurnDownRightIconLight as UTurnDownRightIconLightSharpDuotone, UTurnDownRightIconRegular as UTurnDownRightIconRegularSharpDuotone, UTurnDownRightIconSolid as UTurnDownRightIconSolidSharpDuotone, UTurnDownRightIconThin as UTurnDownRightIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnDownRightIconLightClassic,
    "regular": UTurnDownRightIconRegularClassic,
    "solid": UTurnDownRightIconSolidClassic,
    "thin": UTurnDownRightIconThinClassic,
  },
  "duotone": {
    "default": UTurnDownRightIconDefaultDuotone,
    "light": UTurnDownRightIconLightDuotone,
    "regular": UTurnDownRightIconRegularDuotone,
    "thin": UTurnDownRightIconThinDuotone,
  },
  "sharp": {
    "light": UTurnDownRightIconLightSharp,
    "regular": UTurnDownRightIconRegularSharp,
    "solid": UTurnDownRightIconSolidSharp,
    "thin": UTurnDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnDownRightIconLightSharpDuotone,
    "regular": UTurnDownRightIconRegularSharpDuotone,
    "solid": UTurnDownRightIconSolidSharpDuotone,
    "thin": UTurnDownRightIconThinSharpDuotone,
  },
};

export const UTurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
