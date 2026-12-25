import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnRightUpIconLight as UTurnRightUpIconLightClassic, UTurnRightUpIconRegular as UTurnRightUpIconRegularClassic, UTurnRightUpIconSolid as UTurnRightUpIconSolidClassic, UTurnRightUpIconThin as UTurnRightUpIconThinClassic } from "../static/classic/u.js";
import { UTurnRightUpIconDefault as UTurnRightUpIconDefaultDuotone, UTurnRightUpIconLight as UTurnRightUpIconLightDuotone, UTurnRightUpIconRegular as UTurnRightUpIconRegularDuotone, UTurnRightUpIconThin as UTurnRightUpIconThinDuotone } from "../static/duotone/u.js";
import { UTurnRightUpIconLight as UTurnRightUpIconLightSharp, UTurnRightUpIconRegular as UTurnRightUpIconRegularSharp, UTurnRightUpIconSolid as UTurnRightUpIconSolidSharp, UTurnRightUpIconThin as UTurnRightUpIconThinSharp } from "../static/sharp/u.js";
import { UTurnRightUpIconLight as UTurnRightUpIconLightSharpDuotone, UTurnRightUpIconRegular as UTurnRightUpIconRegularSharpDuotone, UTurnRightUpIconSolid as UTurnRightUpIconSolidSharpDuotone, UTurnRightUpIconThin as UTurnRightUpIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnRightUpIconLightClassic,
    "regular": UTurnRightUpIconRegularClassic,
    "solid": UTurnRightUpIconSolidClassic,
    "thin": UTurnRightUpIconThinClassic,
  },
  "duotone": {
    "default": UTurnRightUpIconDefaultDuotone,
    "light": UTurnRightUpIconLightDuotone,
    "regular": UTurnRightUpIconRegularDuotone,
    "thin": UTurnRightUpIconThinDuotone,
  },
  "sharp": {
    "light": UTurnRightUpIconLightSharp,
    "regular": UTurnRightUpIconRegularSharp,
    "solid": UTurnRightUpIconSolidSharp,
    "thin": UTurnRightUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnRightUpIconLightSharpDuotone,
    "regular": UTurnRightUpIconRegularSharpDuotone,
    "solid": UTurnRightUpIconSolidSharpDuotone,
    "thin": UTurnRightUpIconThinSharpDuotone,
  },
};

export const UTurnRightUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
