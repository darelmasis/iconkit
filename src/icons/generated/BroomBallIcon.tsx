import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BroomBallIconLight as BroomBallIconLightClassic, BroomBallIconRegular as BroomBallIconRegularClassic, BroomBallIconSolid as BroomBallIconSolidClassic, BroomBallIconThin as BroomBallIconThinClassic } from "../static/classic/b.js";
import { BroomBallIconDefault as BroomBallIconDefaultDuotone, BroomBallIconLight as BroomBallIconLightDuotone, BroomBallIconRegular as BroomBallIconRegularDuotone, BroomBallIconThin as BroomBallIconThinDuotone } from "../static/duotone/b.js";
import { BroomBallIconLight as BroomBallIconLightSharp, BroomBallIconRegular as BroomBallIconRegularSharp, BroomBallIconSolid as BroomBallIconSolidSharp, BroomBallIconThin as BroomBallIconThinSharp } from "../static/sharp/b.js";
import { BroomBallIconLight as BroomBallIconLightSharpDuotone, BroomBallIconRegular as BroomBallIconRegularSharpDuotone, BroomBallIconSolid as BroomBallIconSolidSharpDuotone, BroomBallIconThin as BroomBallIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BroomBallIconLightClassic,
    "regular": BroomBallIconRegularClassic,
    "solid": BroomBallIconSolidClassic,
    "thin": BroomBallIconThinClassic,
  },
  "duotone": {
    "default": BroomBallIconDefaultDuotone,
    "light": BroomBallIconLightDuotone,
    "regular": BroomBallIconRegularDuotone,
    "thin": BroomBallIconThinDuotone,
  },
  "sharp": {
    "light": BroomBallIconLightSharp,
    "regular": BroomBallIconRegularSharp,
    "solid": BroomBallIconSolidSharp,
    "thin": BroomBallIconThinSharp,
  },
  "sharp-duotone": {
    "light": BroomBallIconLightSharpDuotone,
    "regular": BroomBallIconRegularSharpDuotone,
    "solid": BroomBallIconSolidSharpDuotone,
    "thin": BroomBallIconThinSharpDuotone,
  },
};

export const BroomBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
