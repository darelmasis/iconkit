import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnRightDownIconLight as UTurnRightDownIconLightClassic, UTurnRightDownIconRegular as UTurnRightDownIconRegularClassic, UTurnRightDownIconSolid as UTurnRightDownIconSolidClassic, UTurnRightDownIconThin as UTurnRightDownIconThinClassic } from "../static/classic/u.js";
import { UTurnRightDownIconDefault as UTurnRightDownIconDefaultDuotone, UTurnRightDownIconLight as UTurnRightDownIconLightDuotone, UTurnRightDownIconRegular as UTurnRightDownIconRegularDuotone, UTurnRightDownIconThin as UTurnRightDownIconThinDuotone } from "../static/duotone/u.js";
import { UTurnRightDownIconLight as UTurnRightDownIconLightSharp, UTurnRightDownIconRegular as UTurnRightDownIconRegularSharp, UTurnRightDownIconSolid as UTurnRightDownIconSolidSharp, UTurnRightDownIconThin as UTurnRightDownIconThinSharp } from "../static/sharp/u.js";
import { UTurnRightDownIconLight as UTurnRightDownIconLightSharpDuotone, UTurnRightDownIconRegular as UTurnRightDownIconRegularSharpDuotone, UTurnRightDownIconSolid as UTurnRightDownIconSolidSharpDuotone, UTurnRightDownIconThin as UTurnRightDownIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnRightDownIconLightClassic,
    "regular": UTurnRightDownIconRegularClassic,
    "solid": UTurnRightDownIconSolidClassic,
    "thin": UTurnRightDownIconThinClassic,
  },
  "duotone": {
    "default": UTurnRightDownIconDefaultDuotone,
    "light": UTurnRightDownIconLightDuotone,
    "regular": UTurnRightDownIconRegularDuotone,
    "thin": UTurnRightDownIconThinDuotone,
  },
  "sharp": {
    "light": UTurnRightDownIconLightSharp,
    "regular": UTurnRightDownIconRegularSharp,
    "solid": UTurnRightDownIconSolidSharp,
    "thin": UTurnRightDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnRightDownIconLightSharpDuotone,
    "regular": UTurnRightDownIconRegularSharpDuotone,
    "solid": UTurnRightDownIconSolidSharpDuotone,
    "thin": UTurnRightDownIconThinSharpDuotone,
  },
};

export const UTurnRightDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
