'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import clsx from 'clsx';
import styles from './Avatar.module.scss';

type AvatarProps = {
  className?: string;
};

const Avatar = ({ className }: AvatarProps) => {
  const [xOffset, setXOffset] = useState(0);
  const [yOffset, setYOffset] = useState(0);

  const photoContainerFactor = 0.005;
  const photoFactor = 0.005;
  const dropFactor = 0.015;
  const rotationFactor = 0.02;

  const handleMouseMove = (event: MouseEvent) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Calculate relative position from center
    const relativeX = event.pageX - centerX;
    const relativeY = event.pageY - centerY;

    // Only set if within viewport bounds
    if (
      event.pageX >= 0 &&
      event.pageX <= window.innerWidth &&
      event.pageY >= 0 &&
      event.pageY <= window.innerHeight
    ) {
      setXOffset(relativeX);
      setYOffset(relativeY);
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const getOffset = (factor: number) => {
    const relativeX = Math.round(xOffset * factor);
    const relativeY = Math.round(yOffset * factor);
    const rotateX = Math.round(-yOffset * rotationFactor);
    const rotateY = Math.round(-xOffset * rotationFactor);

    return {
      x: relativeX,
      y: relativeY,
      rotateX,
      rotateY,
    };
  };

  return (
    <div className={clsx(styles.avatar, className)}>
      <div
        className={styles.drop}
        style={{
          transform: `translate(${getOffset(dropFactor).x}px, ${getOffset(dropFactor).y}px) rotateX(${getOffset(dropFactor).rotateX}deg) rotateY(${getOffset(dropFactor).rotateY}deg)`,
        }}
      />
      <div
        className={styles.photoContainer}
        style={{
          transform: `translate(${getOffset(photoContainerFactor).x}px, ${getOffset(photoContainerFactor).y}px)`,
        }}
      >
        <Image
          src="/photo.jpg"
          alt="Photo of Nathan Shubert-Harbison"
          width={160}
          height={160}
          className={styles.photo}
          style={{
            transform: `translate(-50%, -50%) scale(1.1) translate(${getOffset(photoFactor).x}px, ${getOffset(photoFactor).y}px)`,
          }}
        />
      </div>
    </div>
  );
};

export default Avatar;
