import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BackspaceIconLight as BackspaceIconLightClassic, BackspaceIconRegular as BackspaceIconRegularClassic, BackspaceIconSolid as BackspaceIconSolidClassic, BackspaceIconThin as BackspaceIconThinClassic } from "../static/classic/b.js";
import { BackspaceIconDefault as BackspaceIconDefaultDuotone, BackspaceIconLight as BackspaceIconLightDuotone, BackspaceIconRegular as BackspaceIconRegularDuotone, BackspaceIconThin as BackspaceIconThinDuotone } from "../static/duotone/b.js";
import { BackspaceIconLight as BackspaceIconLightSharp, BackspaceIconRegular as BackspaceIconRegularSharp, BackspaceIconSolid as BackspaceIconSolidSharp, BackspaceIconThin as BackspaceIconThinSharp } from "../static/sharp/b.js";
import { BackspaceIconLight as BackspaceIconLightSharpDuotone, BackspaceIconRegular as BackspaceIconRegularSharpDuotone, BackspaceIconSolid as BackspaceIconSolidSharpDuotone, BackspaceIconThin as BackspaceIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BackspaceIconLightClassic,
    "regular": BackspaceIconRegularClassic,
    "solid": BackspaceIconSolidClassic,
    "thin": BackspaceIconThinClassic,
  },
  "duotone": {
    "default": BackspaceIconDefaultDuotone,
    "light": BackspaceIconLightDuotone,
    "regular": BackspaceIconRegularDuotone,
    "thin": BackspaceIconThinDuotone,
  },
  "sharp": {
    "light": BackspaceIconLightSharp,
    "regular": BackspaceIconRegularSharp,
    "solid": BackspaceIconSolidSharp,
    "thin": BackspaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": BackspaceIconLightSharpDuotone,
    "regular": BackspaceIconRegularSharpDuotone,
    "solid": BackspaceIconSolidSharpDuotone,
    "thin": BackspaceIconThinSharpDuotone,
  },
};

export const BackspaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
