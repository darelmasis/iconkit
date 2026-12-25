import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileTearIconLight as FaceSmileTearIconLightClassic, FaceSmileTearIconRegular as FaceSmileTearIconRegularClassic, FaceSmileTearIconSolid as FaceSmileTearIconSolidClassic, FaceSmileTearIconThin as FaceSmileTearIconThinClassic } from "../static/classic/f.js";
import { FaceSmileTearIconDefault as FaceSmileTearIconDefaultDuotone, FaceSmileTearIconLight as FaceSmileTearIconLightDuotone, FaceSmileTearIconRegular as FaceSmileTearIconRegularDuotone, FaceSmileTearIconThin as FaceSmileTearIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileTearIconLight as FaceSmileTearIconLightSharp, FaceSmileTearIconRegular as FaceSmileTearIconRegularSharp, FaceSmileTearIconSolid as FaceSmileTearIconSolidSharp, FaceSmileTearIconThin as FaceSmileTearIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileTearIconLight as FaceSmileTearIconLightSharpDuotone, FaceSmileTearIconRegular as FaceSmileTearIconRegularSharpDuotone, FaceSmileTearIconSolid as FaceSmileTearIconSolidSharpDuotone, FaceSmileTearIconThin as FaceSmileTearIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileTearIconLightClassic,
    "regular": FaceSmileTearIconRegularClassic,
    "solid": FaceSmileTearIconSolidClassic,
    "thin": FaceSmileTearIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileTearIconDefaultDuotone,
    "light": FaceSmileTearIconLightDuotone,
    "regular": FaceSmileTearIconRegularDuotone,
    "thin": FaceSmileTearIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileTearIconLightSharp,
    "regular": FaceSmileTearIconRegularSharp,
    "solid": FaceSmileTearIconSolidSharp,
    "thin": FaceSmileTearIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileTearIconLightSharpDuotone,
    "regular": FaceSmileTearIconRegularSharpDuotone,
    "solid": FaceSmileTearIconSolidSharpDuotone,
    "thin": FaceSmileTearIconThinSharpDuotone,
  },
};

export const FaceSmileTearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
