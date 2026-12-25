import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinWinkIconLight as FaceGrinWinkIconLightClassic, FaceGrinWinkIconRegular as FaceGrinWinkIconRegularClassic, FaceGrinWinkIconSolid as FaceGrinWinkIconSolidClassic, FaceGrinWinkIconThin as FaceGrinWinkIconThinClassic } from "../static/classic/f.js";
import { FaceGrinWinkIconDefault as FaceGrinWinkIconDefaultDuotone, FaceGrinWinkIconLight as FaceGrinWinkIconLightDuotone, FaceGrinWinkIconRegular as FaceGrinWinkIconRegularDuotone, FaceGrinWinkIconThin as FaceGrinWinkIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinWinkIconLight as FaceGrinWinkIconLightSharp, FaceGrinWinkIconRegular as FaceGrinWinkIconRegularSharp, FaceGrinWinkIconSolid as FaceGrinWinkIconSolidSharp, FaceGrinWinkIconThin as FaceGrinWinkIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinWinkIconLight as FaceGrinWinkIconLightSharpDuotone, FaceGrinWinkIconRegular as FaceGrinWinkIconRegularSharpDuotone, FaceGrinWinkIconSolid as FaceGrinWinkIconSolidSharpDuotone, FaceGrinWinkIconThin as FaceGrinWinkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinWinkIconLightClassic,
    "regular": FaceGrinWinkIconRegularClassic,
    "solid": FaceGrinWinkIconSolidClassic,
    "thin": FaceGrinWinkIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinWinkIconDefaultDuotone,
    "light": FaceGrinWinkIconLightDuotone,
    "regular": FaceGrinWinkIconRegularDuotone,
    "thin": FaceGrinWinkIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinWinkIconLightSharp,
    "regular": FaceGrinWinkIconRegularSharp,
    "solid": FaceGrinWinkIconSolidSharp,
    "thin": FaceGrinWinkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinWinkIconLightSharpDuotone,
    "regular": FaceGrinWinkIconRegularSharpDuotone,
    "solid": FaceGrinWinkIconSolidSharpDuotone,
    "thin": FaceGrinWinkIconThinSharpDuotone,
  },
};

export const FaceGrinWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
