import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FootWingIconLight as FootWingIconLightClassic, FootWingIconRegular as FootWingIconRegularClassic, FootWingIconSolid as FootWingIconSolidClassic, FootWingIconThin as FootWingIconThinClassic } from "../static/classic/f.js";
import { FootWingIconDefault as FootWingIconDefaultDuotone, FootWingIconLight as FootWingIconLightDuotone, FootWingIconRegular as FootWingIconRegularDuotone, FootWingIconThin as FootWingIconThinDuotone } from "../static/duotone/f.js";
import { FootWingIconLight as FootWingIconLightSharp, FootWingIconRegular as FootWingIconRegularSharp, FootWingIconSolid as FootWingIconSolidSharp, FootWingIconThin as FootWingIconThinSharp } from "../static/sharp/f.js";
import { FootWingIconLight as FootWingIconLightSharpDuotone, FootWingIconRegular as FootWingIconRegularSharpDuotone, FootWingIconSolid as FootWingIconSolidSharpDuotone, FootWingIconThin as FootWingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FootWingIconLightClassic,
    "regular": FootWingIconRegularClassic,
    "solid": FootWingIconSolidClassic,
    "thin": FootWingIconThinClassic,
  },
  "duotone": {
    "default": FootWingIconDefaultDuotone,
    "light": FootWingIconLightDuotone,
    "regular": FootWingIconRegularDuotone,
    "thin": FootWingIconThinDuotone,
  },
  "sharp": {
    "light": FootWingIconLightSharp,
    "regular": FootWingIconRegularSharp,
    "solid": FootWingIconSolidSharp,
    "thin": FootWingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FootWingIconLightSharpDuotone,
    "regular": FootWingIconRegularSharpDuotone,
    "solid": FootWingIconSolidSharpDuotone,
    "thin": FootWingIconThinSharpDuotone,
  },
};

export const FootWingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
