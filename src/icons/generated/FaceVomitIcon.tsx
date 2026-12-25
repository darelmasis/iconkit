import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceVomitIconLight as FaceVomitIconLightClassic, FaceVomitIconRegular as FaceVomitIconRegularClassic, FaceVomitIconSolid as FaceVomitIconSolidClassic, FaceVomitIconThin as FaceVomitIconThinClassic } from "../static/classic/f.js";
import { FaceVomitIconDefault as FaceVomitIconDefaultDuotone, FaceVomitIconLight as FaceVomitIconLightDuotone, FaceVomitIconRegular as FaceVomitIconRegularDuotone, FaceVomitIconThin as FaceVomitIconThinDuotone } from "../static/duotone/f.js";
import { FaceVomitIconLight as FaceVomitIconLightSharp, FaceVomitIconRegular as FaceVomitIconRegularSharp, FaceVomitIconSolid as FaceVomitIconSolidSharp, FaceVomitIconThin as FaceVomitIconThinSharp } from "../static/sharp/f.js";
import { FaceVomitIconLight as FaceVomitIconLightSharpDuotone, FaceVomitIconRegular as FaceVomitIconRegularSharpDuotone, FaceVomitIconSolid as FaceVomitIconSolidSharpDuotone, FaceVomitIconThin as FaceVomitIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceVomitIconLightClassic,
    "regular": FaceVomitIconRegularClassic,
    "solid": FaceVomitIconSolidClassic,
    "thin": FaceVomitIconThinClassic,
  },
  "duotone": {
    "default": FaceVomitIconDefaultDuotone,
    "light": FaceVomitIconLightDuotone,
    "regular": FaceVomitIconRegularDuotone,
    "thin": FaceVomitIconThinDuotone,
  },
  "sharp": {
    "light": FaceVomitIconLightSharp,
    "regular": FaceVomitIconRegularSharp,
    "solid": FaceVomitIconSolidSharp,
    "thin": FaceVomitIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceVomitIconLightSharpDuotone,
    "regular": FaceVomitIconRegularSharpDuotone,
    "solid": FaceVomitIconSolidSharpDuotone,
    "thin": FaceVomitIconThinSharpDuotone,
  },
};

export const FaceVomitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
